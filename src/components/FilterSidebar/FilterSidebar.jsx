import React, { useState } from 'react'
import { COLS_DEFAULT, ROWS } from '../../data/data.js'

function uniqueVals(field) {
  return [...new Set(ROWS.map(r => r[field]))].filter(Boolean).sort()
}

function FilterSidebarField({ col, state, act }) {
  const [open, setOpen] = useState(false)
  const vals = uniqueVals(col.id)

  // Draft values (what's selected in sidebar, independent of active filters)
  const draftVals = state.filterSidebarDrafts[col.id] || []
  // Enabled toggle state
  const enabled = !!state.filterSidebarMeta[col.id]

  function toggleVal(v) {
    const newVals = draftVals.includes(v)
      ? draftVals.filter(x => x !== v)
      : [...draftVals, v]
    act('SIDEBAR_SET_VALS', { field: col.id, vals: newVals })
  }

  return (
    <div className="fsb-field">
      <div className="fsb-field-header" onClick={() => setOpen(o => !o)}>
        <span className={`fsb-field-chevron${open ? ' open' : ''}`}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M3 4.5l3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
        <span className="fsb-field-name">{col.label}</span>
        {draftVals.length > 0 && <span className="fsb-field-count">{draftVals.length}</span>}
        {/* Enable/disable toggle */}
        <label
          className="sp-toggle fsb-field-toggle"
          onClick={e => e.stopPropagation()}
          title={enabled ? 'Фильтр активен' : 'Фильтр отключён'}
        >
          <input
            type="checkbox"
            checked={enabled}
            onChange={() => act('SIDEBAR_TOGGLE_ENABLED', { field: col.id })}
          />
          <span className="sp-toggle-track" />
        </label>
        {draftVals.length > 0 && (
          <button
            className="fsb-field-clear"
            onClick={e => {
              e.stopPropagation()
              act('SIDEBAR_SET_VALS', { field: col.id, vals: [] })
            }}
            title="Сбросить"
          >
            <svg width="11" height="11" viewBox="0 0 14 14" fill="none"><path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
          </button>
        )}
      </div>
      {open && (
        <div className="fsb-field-values">
          {vals.map(v => {
            const isChecked = draftVals.includes(v)
            return (
              <label key={v} className="fsb-val-item">
                <input
                  type="checkbox"
                  checked={isChecked}
                  style={{ accentColor:'var(--accent)', cursor:'pointer' }}
                  onChange={() => toggleVal(v)}
                />
                {v}
              </label>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default function FilterSidebar({ state, act }) {
  const activeCount = Object.values(state.filterSidebarMeta).filter(Boolean).length

  return (
    <div className={`filter-sidebar${state.filterSidebarOpen ? ' open' : ''}`}>
      <div className="filter-sidebar-inner">
        <div className="filter-sidebar-header">
          <span className="filter-sidebar-title">
            Расширенный фильтр
            {activeCount > 0 && <span className="fsb-active-badge">{activeCount}</span>}
          </span>
          <button
            className="filter-sidebar-close"
            onClick={() => act('SET_FILTER_SIDEBAR_OPEN', { value: false })}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
          </button>
        </div>
        <div className="filter-sidebar-body">
          {COLS_DEFAULT.map(col => (
            <FilterSidebarField key={col.id} col={col} state={state} act={act} />
          ))}
        </div>
        <div className="fsb-apply-row">
          {activeCount > 0 && (
            <button
              className="dd-cancel"
              style={{flex:1}}
              onClick={() => {
                // Disable all enabled filters
                COLS_DEFAULT.forEach(col => {
                  if (state.filterSidebarMeta[col.id]) {
                    act('SIDEBAR_TOGGLE_ENABLED', { field: col.id })
                  }
                })
              }}
            >
              Сбросить все
            </button>
          )}
          <button
            className="dd-apply"
            style={{flex:1}}
            onClick={() => act('SET_FILTER_SIDEBAR_OPEN', { value: false })}
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  )
}
