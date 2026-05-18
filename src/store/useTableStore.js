import { useReducer, useCallback } from 'react';
import { COLS_DEFAULT, ROWS, PRESET_STATES } from '../data/data.js';

function makeDefaultColVis() {
  return Object.fromEntries(COLS_DEFAULT.map(c => [c.id, !c.hiddenByDefault]));
}

function makeInitialState() {
  return {
    cols: COLS_DEFAULT.map(c => ({ ...c })),
    colVis: makeDefaultColVis(),
    pinnedCols: new Set(),
    sorts: [],
    filters: [],
    colVisOpen: false,
    settingsOpen: false,
    sortPanelOpen: false,
    filterAddOpen: false,
    filterAddStep: 'columns',
    filterAddActiveCol: null,
    filterAddDraft: null,
    colFilterOpen: null,
    colFilterDraft: null,
    colFilterAnchorRect: null,
    searchQuery: '',
    showSearch: false,
    showRowNum: false,
    selectedRows: new Set(),
    activeState: -1,
    errorCells: null,
    warnCells: null,
    okCells: null,
    forceEmpty: false,
    // New fields
    activeView: 'table',
    hierCollapsed: new Set(),
    filterSidebarOpen: false,
    filterSidebarDrafts: {},
    filterSidebarMeta: {},
    showClosedFilters: false,
    closedFilterOpen: null,
    expandableRows: false,
    expandedRows: new Set(),
    rowMenuMode: false,
    openRowMenu: null,
    showPagination: false,
    currentPage: 1,
    pageSize: 10,
    horizontalScroll: false,
  };
}

function reducer(state, action) {
  switch (action.type) {
    case 'APPLY_PRESET': {
      const i = action.index;
      const base = {
        ...makeInitialState(),
        activeState: i,
        cols: state.cols, // preserve column order
      };
      switch (i) {
        case 0: // По умолчанию
          return {
            ...base,
            cols: COLS_DEFAULT.map(c => ({ ...c })),
            colVis: makeDefaultColVis(),
            pinnedCols: new Set(),
          };
        case 1: // Панель сортировки
          return { ...base, sorts: [{field:'fio',dir:'asc'},{field:'date',dir:'desc'}], sortPanelOpen: true };
        case 2: // Активные фильтры
          return { ...base, filters: [
            {field:'status', values:['Активен']},
            {field:'dept',   values:['Аналитика','Разработка']},
          ]};
        case 3: // Настройка колонок
          return { ...base, colVisOpen: true };
        case 4: // Ошибки
          return { ...base, errorCells: { 1:['dept'], 3:['fio','status'], 5:['dept'] } };
        case 5: // Состояния ячеек
          return {
            ...base,
            errorCells: { 0:['fio'], 3:['status'], 6:['dept'] },
            warnCells:  { 1:['date'], 4:['fio','dept'], 7:['status'] },
            okCells:    { 2:['category'], 5:['fio'], 8:['date','status'] },
          };
        case 6: // Поиск
          return { ...base, showSearch: true, searchQuery: 'Иван' };
        case 7: // Empty state
          return { ...base, filters: [
            {field:'status', values:['Заблокирован']},
            {field:'dept',   values:['Финансы']},
          ], forceEmpty: true };
        case 8: // Фильтр колонки
          return { ...base, colFilterOpen: 'status', colFilterDraft: { field: 'status', sel: new Set(['Активен']) } };
        case 9: // Пагинация
          return { ...base, showPagination: true, currentPage: 1, pageSize: 10 };
        case 10: // Меню строки
          return { ...base, rowMenuMode: true };
        case 11: // Раскрытые строки
          return { ...base, expandableRows: true };
        case 12: // Расширенные фильтры
          return { ...base, filterSidebarOpen: true };
        case 13: // Горизонтальный скролл
          return { ...base, horizontalScroll: true, colVis: Object.fromEntries(COLS_DEFAULT.map(c => [c.id, true])) };
        default: return base;
      }
    }

    case 'SET_SORT_PANEL_OPEN':
      return { ...state, sortPanelOpen: action.value, settingsOpen: false };

    case 'SET_SETTINGS_OPEN':
      return { ...state, settingsOpen: action.value, sortPanelOpen: false };

    case 'SET_COL_VIS_OPEN':
      return { ...state, colVisOpen: action.value, settingsOpen: !action.value };

    case 'TOGGLE_COL_VIS': {
      const { colId } = action;
      const visCount = Object.values(state.colVis).filter(Boolean).length;
      if (state.colVis[colId] && visCount <= 1) return state;
      const colVis = { ...state.colVis, [colId]: !state.colVis[colId] };
      // If hiding a pinned col, remove from pinnedCols
      const pinnedCols = new Set(state.pinnedCols);
      if (!colVis[colId]) {
        pinnedCols.delete(colId);
        // Recalculate contiguous pins
        const visCols = state.cols.filter(c => colVis[c.id]);
        const newPinned = new Set();
        for (const c of visCols) {
          if (pinnedCols.has(c.id)) newPinned.add(c.id);
          else break;
        }
        return { ...state, colVis, pinnedCols: newPinned };
      }
      return { ...state, colVis };
    }

    case 'TOGGLE_PIN': {
      const { colId } = action;
      const visCols = state.cols.filter(c => state.colVis[c.id]);
      const idx = visCols.findIndex(c => c.id === colId);
      if (idx < 0) return state;
      let pinnedCols;
      if (state.pinnedCols.has(colId)) {
        // Unpin: remove from this col onwards
        pinnedCols = new Set(visCols.slice(0, idx).map(c => c.id));
      } else {
        // Pin: pin up to and including this col
        pinnedCols = new Set(visCols.slice(0, idx + 1).map(c => c.id));
      }
      return { ...state, pinnedCols };
    }

    case 'REORDER_COLS': {
      const { newCols, srcId } = action;
      const wasPinned = state.pinnedCols.has(srcId);
      const oldVisCols = state.cols.filter(c => state.colVis[c.id]);
      const oldPinCount = oldVisCols.filter(c => state.pinnedCols.has(c.id)).length;

      const newVisCols = newCols.filter(c => state.colVis[c.id]);
      const newVisIdx = newVisCols.findIndex(c => c.id === srcId);
      let newPinCount = oldPinCount;
      if (oldPinCount > 0) {
        if (!wasPinned && newVisIdx < oldPinCount) newPinCount = oldPinCount + 1;
        else if (wasPinned && newVisIdx >= oldPinCount) newPinCount = oldPinCount - 1;
      }
      const pinnedCols = new Set(newVisCols.slice(0, Math.max(0, newPinCount)).map(c => c.id));
      return { ...state, cols: newCols, pinnedCols };
    }

    case 'RESET_COLS':
      return {
        ...state,
        cols: COLS_DEFAULT.map(c => ({ ...c })),
        colVis: makeDefaultColVis(),
        pinnedCols: new Set(),
      };

    case 'ADD_SORT': {
      const exists = state.sorts.find(s => s.field === action.field);
      if (exists) return state;
      return { ...state, sorts: [...state.sorts, { field: action.field, dir: 'asc' }] };
    }

    case 'UPDATE_SORT': {
      const sorts = state.sorts.map(s =>
        s.field === action.field ? { ...s, [action.key]: action.value } : s
      );
      return { ...state, sorts };
    }

    case 'REMOVE_SORT':
      return { ...state, sorts: state.sorts.filter(s => s.field !== action.field) };

    case 'CLEAR_SORTS':
      return { ...state, sorts: [] };

    case 'TOGGLE_COL_SORT': {
      const existing = state.sorts.find(s => s.field === action.colId);
      if (!existing) {
        return { ...state, sorts: [{ field: action.colId, dir: 'asc' }] };
      }
      if (existing.dir === 'asc') {
        return { ...state, sorts: state.sorts.map(s => s.field === action.colId ? { ...s, dir: 'desc' } : s) };
      }
      return { ...state, sorts: state.sorts.filter(s => s.field !== action.colId) };
    }

    case 'ADD_FILTER': {
      const { field, values } = action;
      const existing = state.filters.findIndex(f => f.field === field);
      if (existing >= 0) {
        const filters = state.filters.map((f, i) => i === existing ? { ...f, values } : f);
        return { ...state, filters, filterAddOpen: false, filterAddDraft: null, filterAddStep: 'columns', filterAddActiveCol: null };
      }
      return {
        ...state,
        filters: [...state.filters, { field, values }],
        filterAddOpen: false, filterAddDraft: null, filterAddStep: 'columns', filterAddActiveCol: null,
        activeState: -1,
      };
    }

    case 'REMOVE_FILTER_VALUE': {
      const { field, value } = action;
      const filters = state.filters
        .map(f => f.field === field ? { ...f, values: f.values.filter(v => v !== value) } : f)
        .filter(f => f.values.length > 0);
      return { ...state, filters, activeState: -1 };
    }

    case 'REMOVE_FILTER_FIELD':
      return { ...state, filters: state.filters.filter(f => f.field !== action.field), activeState: -1 };

    case 'CLEAR_FILTERS':
      return { ...state, filters: [], activeState: -1 };

    case 'SET_FILTER_ADD_OPEN':
      return {
        ...state,
        filterAddOpen: action.value,
        settingsOpen: false,
        sortPanelOpen: false,
        colVisOpen: false,
        filterAddStep: action.value ? 'columns' : state.filterAddStep,
        filterAddActiveCol: action.value ? null : state.filterAddActiveCol,
        filterAddDraft: action.value ? null : state.filterAddDraft,
      };

    case 'FILTER_ADD_SELECT_COL':
      return {
        ...state,
        filterAddStep: 'values',
        filterAddActiveCol: action.colId,
        filterAddDraft: { field: action.colId, sel: new Set(
          (state.filters.find(f => f.field === action.colId)?.values) || []
        )},
      };

    case 'FILTER_ADD_TOGGLE_VAL': {
      if (!state.filterAddDraft) return state;
      const sel = new Set(state.filterAddDraft.sel);
      if (sel.has(action.value)) sel.delete(action.value);
      else sel.add(action.value);
      const newDraft = { ...state.filterAddDraft, sel };
      // Immediately apply
      const { field } = newDraft;
      const values = [...sel];
      const existing = state.filters.findIndex(f => f.field === field);
      let filters;
      if (values.length === 0) {
        filters = state.filters.filter(f => f.field !== field);
      } else if (existing >= 0) {
        filters = state.filters.map((f, i) => i === existing ? { ...f, values } : f);
      } else {
        filters = [...state.filters, { field, values }];
      }
      return { ...state, filterAddDraft: newDraft, filters, activeState: -1 };
    }

    case 'FILTER_ADD_APPLY': {
      if (!state.filterAddDraft) return state;
      const { field, sel } = state.filterAddDraft;
      const values = [...sel];
      const existing = state.filters.findIndex(f => f.field === field);
      let filters;
      if (values.length === 0) {
        filters = state.filters.filter(f => f.field !== field);
      } else if (existing >= 0) {
        filters = state.filters.map((f, i) => i === existing ? { ...f, values } : f);
      } else {
        filters = [...state.filters, { field, values }];
      }
      return {
        ...state,
        filters,
        // keep panel open — don't reset filterAddStep/filterAddActiveCol/filterAddDraft
        activeState: -1,
      };
    }

    case 'FILTER_ADD_BACK':
      return { ...state, filterAddStep: 'columns', filterAddActiveCol: null, filterAddDraft: null };

    case 'OPEN_COL_FILTER': {
      const existing = state.filters.find(f => f.field === action.colId);
      return {
        ...state,
        colFilterOpen: action.colId,
        colFilterDraft: { field: action.colId, sel: new Set(existing?.values || []) },
        colFilterAnchorRect: action.anchorRect || null,
        filterAddOpen: false,
        settingsOpen: false,
        colVisOpen: false,
      };
    }

    case 'COL_FILTER_TOGGLE_VAL': {
      if (!state.colFilterDraft) return state;
      const sel = new Set(state.colFilterDraft.sel);
      if (sel.has(action.value)) sel.delete(action.value);
      else sel.add(action.value);
      const newDraft = { ...state.colFilterDraft, sel };
      // Immediately apply filter without closing
      const { field } = newDraft;
      const values = [...sel];
      const existing = state.filters.findIndex(f => f.field === field);
      let filters;
      if (values.length === 0) {
        filters = state.filters.filter(f => f.field !== field);
      } else if (existing >= 0) {
        filters = state.filters.map((f, i) => i === existing ? { ...f, values } : f);
      } else {
        filters = [...state.filters, { field, values }];
      }
      return { ...state, colFilterDraft: newDraft, filters, activeState: -1 };
    }

    case 'COL_FILTER_APPLY': {
      if (!state.colFilterDraft) return state;
      const { field, sel } = state.colFilterDraft;
      const values = [...sel];
      const existing = state.filters.findIndex(f => f.field === field);
      let filters;
      if (values.length === 0) {
        filters = state.filters.filter(f => f.field !== field);
      } else if (existing >= 0) {
        filters = state.filters.map((f, i) => i === existing ? { ...f, values } : f);
      } else {
        filters = [...state.filters, { field, values }];
      }
      return { ...state, filters, colFilterOpen: null, colFilterDraft: null, activeState: -1 };
    }

    case 'CLOSE_COL_FILTER':
      return { ...state, colFilterOpen: null, colFilterDraft: null };

    case 'CLOSE_ALL':
      return {
        ...state,
        settingsOpen: false,
        colVisOpen: false,
        sortPanelOpen: false,
        filterAddOpen: false,
        colFilterOpen: null,
        colFilterDraft: null,
        openRowMenu: null,
      };

    case 'SET_SEARCH':
      return { ...state, searchQuery: action.value };

    case 'SET_SHOW_SEARCH':
      return { ...state, showSearch: action.value, searchQuery: '' };

    case 'TOGGLE_ROW_NUM':
      return { ...state, showRowNum: !state.showRowNum };

    case 'TOGGLE_ROW_SELECT': {
      const selectedRows = new Set(state.selectedRows);
      if (selectedRows.has(action.idx)) selectedRows.delete(action.idx);
      else selectedRows.add(action.idx);
      return { ...state, selectedRows };
    }

    case 'SELECT_ALL_ROWS': {
      const { indices } = action;
      const allSelected = indices.every(i => state.selectedRows.has(i));
      const selectedRows = allSelected ? new Set() : new Set(indices);
      return { ...state, selectedRows };
    }

    case 'CLEAR_SELECTION':
      return { ...state, selectedRows: new Set() };

    case 'TOGGLE_ROW_EXPAND': {
      const expandedRows = new Set(state.expandedRows);
      if (expandedRows.has(action.idx)) expandedRows.delete(action.idx);
      else expandedRows.add(action.idx);
      return { ...state, expandedRows };
    }

    case 'SET_ROW_MENU':
      return { ...state, openRowMenu: action.idx };

    case 'SET_ACTIVE_VIEW':
      return { ...state, activeView: action.view };

    case 'TOGGLE_HIER_COLLAPSED': {
      const hierCollapsed = new Set(state.hierCollapsed);
      if (hierCollapsed.has(action.key)) hierCollapsed.delete(action.key);
      else hierCollapsed.add(action.key);
      return { ...state, hierCollapsed };
    }

    case 'SET_FILTER_SIDEBAR_OPEN':
      return { ...state, filterSidebarOpen: action.value };

    case 'TOGGLE_FILTER_SIDEBAR_META': {
      const filterSidebarMeta = { ...state.filterSidebarMeta, [action.metaId]: !state.filterSidebarMeta[action.metaId] };
      return { ...state, filterSidebarMeta };
    }

    case 'SIDEBAR_SET_VALS': {
      // Update draft values for a field; sync to filters if that field is enabled
      const { field, vals } = action;
      const drafts = { ...state.filterSidebarDrafts, [field]: vals };
      const enabled = state.filterSidebarMeta[field];
      let filters = state.filters;
      if (enabled) {
        if (vals.length > 0) {
          const idx = filters.findIndex(f => f.field === field);
          filters = idx >= 0
            ? filters.map((f, i) => i === idx ? { ...f, values: vals } : f)
            : [...filters, { field, values: vals }];
        } else {
          filters = filters.filter(f => f.field !== field);
        }
      }
      return { ...state, filterSidebarDrafts: drafts, filters, activeState: -1 };
    }

    case 'SIDEBAR_TOGGLE_ENABLED': {
      // Toggle enabled for a field; sync/remove from filters accordingly
      const { field } = action;
      const nowEnabled = !state.filterSidebarMeta[field];
      const meta = { ...state.filterSidebarMeta, [field]: nowEnabled };
      const vals = state.filterSidebarDrafts[field] || [];
      let filters = state.filters;
      if (nowEnabled && vals.length > 0) {
        const idx = filters.findIndex(f => f.field === field);
        filters = idx >= 0
          ? filters.map((f, i) => i === idx ? { ...f, values: vals } : f)
          : [...filters, { field, values: vals }];
      } else {
        filters = filters.filter(f => f.field !== field);
      }
      return { ...state, filterSidebarMeta: meta, filters, activeState: -1 };
    }

    case 'TOGGLE_SHOW_CLOSED_FILTERS':
      return { ...state, showClosedFilters: !state.showClosedFilters };

    case 'SET_CLOSED_FILTER_OPEN':
      return { ...state, closedFilterOpen: action.value };

    case 'SET_EXPANDABLE_ROWS':
      return { ...state, expandableRows: action.value };

    case 'SET_ROW_MENU_MODE':
      return { ...state, rowMenuMode: action.value, openRowMenu: null };

    case 'TOGGLE_ROW_MENU': {
      const next = state.openRowMenu === action.idx ? null : action.idx;
      return { ...state, openRowMenu: next };
    }

    case 'SET_PAGINATION':
      return { ...state, showPagination: action.value, currentPage: 1 };

    case 'SET_PAGE':
      return { ...state, currentPage: action.page };

    case 'SET_PAGE_SIZE':
      return { ...state, pageSize: action.size, currentPage: 1 };

    case 'SET_HORIZONTAL_SCROLL':
      return {
        ...state,
        horizontalScroll: action.value,
        colVis: action.value ? Object.fromEntries(COLS_DEFAULT.map(c => [c.id, true])) : state.colVis,
      };

    case 'SET_FORCE_EMPTY':
      return { ...state, forceEmpty: action.value };

    default:
      return state;
  }
}

export function useTableStore() {
  const [state, dispatch] = useReducer(reducer, null, makeInitialState);
  const act = useCallback((type, payload = {}) => dispatch({ type, ...payload }), []);
  return { state, act };
}

export function parseDate(s) {
  if (!s) return null;
  const [d, m, y] = s.split('.');
  if (!d || !m || !y) return null;
  const dt = new Date(+y, +m - 1, +d);
  return isNaN(dt.getTime()) ? null : dt;
}

export function formatDate(dt) {
  if (!dt) return '';
  const d = String(dt.getDate()).padStart(2, '0');
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  return `${d}.${m}.${dt.getFullYear()}`;
}

export function getSortedFiltered(state) {
  if (state.forceEmpty) return [];
  let rows = ROWS.map((r, origIdx) => ({ ...r, _origIdx: origIdx }));

  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    rows = rows.filter(r => Object.values(r).some(v => String(v).toLowerCase().includes(q)));
  }

  if (state.filters.length) {
    rows = rows.filter(r => state.filters.every(f => {
      if (f.isDateRange) {
        const rowDate = parseDate(r[f.field]);
        if (!rowDate) return false;
        const from = f.dateFrom ? parseDate(f.dateFrom) : null;
        const to = f.dateTo ? parseDate(f.dateTo) : null;
        if (from && rowDate < from) return false;
        if (to && rowDate > to) return false;
        return true;
      }
      return !f.values.length || f.values.includes(r[f.field]);
    }));
  }

  if (state.sorts.length) {
    rows.sort((a, b) => {
      for (const s of state.sorts) {
        if (a[s.field] < b[s.field]) return s.dir === 'asc' ? -1 : 1;
        if (a[s.field] > b[s.field]) return s.dir === 'asc' ?  1 : -1;
      }
      return 0;
    });
  }

  return rows;
}
