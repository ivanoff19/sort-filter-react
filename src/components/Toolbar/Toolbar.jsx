import React, { useRef } from 'react'
import { COLS_DEFAULT } from '../../data/data.js'
import { getSortedFiltered } from '../../store/useTableStore.js'
import SortPanel from './SortPanel.jsx'
import FilterAddPanel from './FilterAddPanel.jsx'
import ColumnsPanel from './ColumnsPanel.jsx'
import ColFilterDropdown from './ColFilterDropdown.jsx'

export default function Toolbar({ state, act }) {
  const filtered = getSortedFiltered(state)
  const total = 20 // ROWS.length

  return (
    <div className="topbar">
      {/* Title row */}
      <div className="topbar-row">
        <span className="topbar-title">Сотрудники</span>
        <span className="topbar-subtitle">{filtered.length} из {total}</span>
      </div>

      {/* Search */}
      {state.showSearch && (
        <div className="search-wrap">
          <div className="search-field">
            <div className="search-input-wrap">
              <input
                className="search-input"
                placeholder="Поиск..."
                value={state.searchQuery}
                onChange={e => act('SET_SEARCH', { value: e.target.value })}
                autoFocus
              />
              <div style={{ display:'flex', alignItems:'center', flexShrink:0 }}>
                <div className="search-icon-right">
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5"/><path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                </div>
                {state.searchQuery && (
                  <>
                    <div className="search-sep" />
                    <button className="search-clear" onClick={() => act('SET_SEARCH', { value: '' })}>×</button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Buttons row */}
      <div className="topbar-row">
        <div className="topbar-left">

          {/* Sort */}
          <div className="sort-panel-wrap">
            <button
              className={`btn${state.sortPanelOpen ? ' active' : ''}`}
              onClick={e => { e.stopPropagation(); act('SET_SORT_PANEL_OPEN', { value: !state.sortPanelOpen }) }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{flexShrink:0}}><path d="M6 12H18M3 6H21M9 18H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Сортировка
              {state.sorts.length > 0 && <span className="badge">{state.sorts.length}</span>}
            </button>
            {state.sortPanelOpen && <SortPanel state={state} act={act} />}
          </div>

          {/* Filter add */}
          <div className="filter-add-wrap dropdown-wrap">
            <button
              className="btn"
              onClick={e => { e.stopPropagation(); act('SET_FILTER_ADD_OPEN', { value: !state.filterAddOpen }) }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{flexShrink:0}}><path d="M2 4.6C2 4.04 2 3.76 2.11 3.55C2.20 3.36 2.36 3.20 2.55 3.11C2.76 3 3.04 3 3.6 3H20.4C20.96 3 21.24 3 21.45 3.11C21.64 3.20 21.80 3.36 21.89 3.55C22 3.76 22 4.04 22 4.6V5.27C22 5.54 22 5.67 21.97 5.80C21.94 5.91 21.89 6.01 21.83 6.11C21.75 6.21 21.65 6.30 21.45 6.48L15.05 12.02C14.85 12.20 14.75 12.29 14.67 12.39C14.61 12.49 14.56 12.59 14.53 12.70C14.50 12.83 14.50 12.96 14.50 13.23V18.46C14.50 18.65 14.50 18.75 14.47 18.84C14.44 18.91 14.40 18.98 14.34 19.03C14.27 19.09 14.18 19.13 13.99 19.20L10.60 20.56C10.23 20.71 10.05 20.78 9.90 20.75C9.77 20.72 9.66 20.65 9.58 20.54C9.50 20.41 9.50 20.21 9.50 19.82V13.23C9.50 12.96 9.50 12.83 9.47 12.70C9.44 12.59 9.39 12.49 9.33 12.39C9.25 12.29 9.15 12.20 8.95 12.02L2.55 6.48C2.35 6.30 2.25 6.21 2.17 6.11C2.11 6.01 2.06 5.91 2.03 5.80C2 5.67 2 5.54 2 5.27V4.6Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Добавить фильтр
              {state.filters.length > 0 && <span className="badge">{state.filters.length}</span>}
            </button>
            {state.filterAddOpen && (
              <FilterAddPanel state={state} act={act} />
            )}
          </div>

          {/* Active filter chips */}
          {state.filters.length > 0 && (
            <div className="inline-filter-chips">
              {state.filters.map(f => (
                <div
                  key={f.field}
                  className="inline-filter-group"
                  onClick={e => {
                    e.stopPropagation()
                    const rect = e.currentTarget.getBoundingClientRect()
                    act('OPEN_COL_FILTER', { colId: f.field, anchorRect: { bottom: rect.bottom, left: rect.left } })
                  }}
                >
                  <span className="inline-filter-label">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none"><path d="M2 4.6C2 4.04 2 3.76 2.11 3.55C2.20 3.36 2.36 3.20 2.55 3.11C2.76 3 3.04 3 3.6 3H20.4C20.96 3 21.24 3 21.45 3.11C21.64 3.20 21.80 3.36 21.89 3.55C22 3.76 22 4.04 22 4.6V5.27C22 5.54 22 5.67 21.97 5.80C21.94 5.91 21.89 6.01 21.83 6.11C21.75 6.21 21.65 6.30 21.45 6.48L15.05 12.02C14.85 12.20 14.75 12.29 14.67 12.39C14.61 12.49 14.56 12.59 14.53 12.70C14.50 12.83 14.50 12.96 14.50 13.23V18.46C14.50 18.65 14.50 18.75 14.47 18.84C14.44 18.91 14.40 18.98 14.34 19.03C14.27 19.09 14.18 19.13 13.99 19.20L10.60 20.56C10.23 20.71 10.05 20.78 9.90 20.75C9.77 20.72 9.66 20.65 9.58 20.54C9.50 20.41 9.50 20.21 9.50 19.82V13.23C9.50 12.96 9.50 12.83 9.47 12.70C9.44 12.59 9.39 12.49 9.33 12.39C9.25 12.29 9.15 12.20 8.95 12.02L2.55 6.48C2.35 6.30 2.25 6.21 2.17 6.11C2.11 6.01 2.06 5.91 2.03 5.80C2 5.67 2 5.54 2 5.27V4.6Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    {COLS_DEFAULT.find(c => c.id === f.field)?.label || f.field}
                  </span>
                  {f.values.map(v => (
                    <span key={v} className="inline-chip">
                      {v}
                      <button
                        className="inline-chip-del"
                        onClick={e => { e.stopPropagation(); act('REMOVE_FILTER_VALUE', { field: f.field, value: v }) }}
                      >×</button>
                    </span>
                  ))}
                  <button
                    className="inline-group-del"
                    onClick={e => { e.stopPropagation(); act('REMOVE_FILTER_FIELD', { field: f.field }) }}
                  >×</button>
                </div>
              ))}
              <button className="reset-all-chip" onClick={() => act('CLEAR_FILTERS')}>
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M1.75 3.5h10.5M5.25 3.5V2.333a.583.583 0 0 1 .583-.583h2.334a.583.583 0 0 1 .583.583V3.5M11.083 3.5l-.583 7.583a.583.583 0 0 1-.583.584H4.083a.583.583 0 0 1-.583-.584L2.917 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                Очистить фильтры
              </button>
            </div>
          )}
        </div>

        {/* Right side */}
        <div style={{ display:'flex', alignItems:'center', gap:8, flexShrink:0, marginLeft:'auto' }}>
          {/* Advanced filter sidebar button */}
          <button
            className={`btn${state.filterSidebarOpen ? ' active' : ''}`}
            onClick={e => { e.stopPropagation(); act('SET_FILTER_SIDEBAR_OPEN', { value: !state.filterSidebarOpen }) }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{flexShrink:0}}>
              <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M8 8h8M8 12h5M8 16h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            Расш. фильтры
          </button>
          <div className="settings-wrap">
            <button
              className="btn btn-primary"
              onClick={e => {
                e.stopPropagation()
                if (state.colVisOpen) act('SET_COL_VIS_OPEN', { value: false })
                else act('SET_SETTINGS_OPEN', { value: !state.settingsOpen })
              }}
            >
              Настроить
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{flexShrink:0}}>
                <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {/* Settings dropdown */}
            {state.settingsOpen && !state.colVisOpen && (
              <div className="settings-panel" onClick={e => e.stopPropagation()}>
                <div
                  className="sp-item"
                  onClick={() => act('SET_COL_VIS_OPEN', { value: true })}
                >
                  <span className="sp-item-icon">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="1" y="2" width="4" height="12" rx="1" stroke="currentColor" strokeWidth="1.4"/><rect x="6" y="2" width="4" height="12" rx="1" stroke="currentColor" strokeWidth="1.4"/><rect x="11" y="2" width="4" height="12" rx="1" stroke="currentColor" strokeWidth="1.4"/></svg>
                  </span>
                  <span className="sp-item-label">Колонки</span>
                  <span className="sp-item-meta">
                    {state.cols.filter(c => state.colVis[c.id]).length}/{state.cols.length}
                    {state.pinnedCols.size > 0 && ` · ${[...state.pinnedCols].filter(id => state.colVis[id]).length} закр.`}
                  </span>
                  <span className="sp-item-arrow">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                </div>
                <div className="sp-item" onClick={e => { e.stopPropagation(); act('TOGGLE_ROW_NUM') }}>
                  <span className="sp-item-icon">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="12" rx="1" stroke="currentColor" strokeWidth="1.4"/><path d="M2 6h12M2 10h12M6 2v12" stroke="currentColor" strokeWidth="1.4"/></svg>
                  </span>
                  <span className="sp-item-label">Номер строки</span>
                  <span className="sp-toggle" style={{pointerEvents:'none'}}>
                    <input type="checkbox" checked={state.showRowNum} readOnly />
                    <span className="sp-toggle-track" />
                  </span>
                </div>
                <div className="sp-item" onClick={e => { e.stopPropagation(); act('TOGGLE_SHOW_CLOSED_FILTERS') }}>
                  <span className="sp-item-icon">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="3" width="12" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.4"/><path d="M2 7h12" stroke="currentColor" strokeWidth="1.4"/></svg>
                  </span>
                  <span className="sp-item-label">Закрытые фильтры</span>
                  <span className="sp-toggle" style={{pointerEvents:'none'}}>
                    <input type="checkbox" checked={state.showClosedFilters} readOnly />
                    <span className="sp-toggle-track" />
                  </span>
                </div>
              </div>
            )}

            {/* Columns panel */}
            {state.colVisOpen && (
              <ColumnsPanel state={state} act={act} />
            )}
          </div>
        </div>
      </div>

      {/* Col filter dropdown (fixed position, portal-like) */}
      {state.colFilterOpen && (
        <ColFilterDropdown state={state} act={act} />
      )}
    </div>
  )
}
