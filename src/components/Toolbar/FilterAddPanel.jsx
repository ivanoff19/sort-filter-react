import React from 'react'
import { COLS_DEFAULT, ROWS } from '../../data/data.js'

function uniqueVals(field) {
  return [...new Set(ROWS.map(r => r[field]))].filter(Boolean).sort()
}

export default function FilterAddPanel({ state, act }) {
  const { filterAddStep, filterAddActiveCol, filterAddDraft } = state

  if (filterAddStep === 'columns') {
    return (
      <div className="filter-add-panel" onClick={e => e.stopPropagation()}>
        <div className="dd-head">
          <span className="dd-head-label">Выберите поле</span>
        </div>
        <div className="dd-sep" />
        {COLS_DEFAULT.map(col => (
          <div
            key={col.id}
            className={`dd-item${state.filters.find(f => f.field === col.id) ? ' active' : ''}`}
            onClick={() => act('FILTER_ADD_SELECT_COL', { colId: col.id })}
          >
            {col.label}
          </div>
        ))}
      </div>
    )
  }

  // Step: values
  const col = COLS_DEFAULT.find(c => c.id === filterAddActiveCol)
  const vals = uniqueVals(filterAddActiveCol)
  const sel = filterAddDraft?.sel || new Set()
  const allSelected = vals.length > 0 && vals.every(v => sel.has(v))
  const someSelected = !allSelected && vals.some(v => sel.has(v))

  function handleSelectAll() {
    if (allSelected) {
      // deselect all
      vals.forEach(v => {
        if (sel.has(v)) act('FILTER_ADD_TOGGLE_VAL', { value: v })
      })
    } else {
      // select all not yet selected
      vals.forEach(v => {
        if (!sel.has(v)) act('FILTER_ADD_TOGGLE_VAL', { value: v })
      })
    }
  }

  return (
    <div className="filter-add-panel" onClick={e => e.stopPropagation()} style={{ minWidth: 220 }}>
      <div className="dd-head" style={{ padding: '8px 12px' }}>
        <button className="dd-head-back" onClick={() => act('FILTER_ADD_BACK')}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 3L5 7l4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
          {col?.label}
        </button>
        {sel.size > 0 && (
          <button
            style={{background:'none',border:'none',cursor:'pointer',color:'var(--text-f)',padding:'2px',borderRadius:4,display:'flex',alignItems:'center'}}
            title="Сбросить"
            onClick={() => vals.forEach(v => { if (sel.has(v)) act('FILTER_ADD_TOGGLE_VAL', { value: v }) })}
          >
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M1.75 3.5h10.5M5.25 3.5V2.333a.583.583 0 0 1 .583-.583h2.334a.583.583 0 0 1 .583.583V3.5M11.083 3.5l-.583 7.583a.583.583 0 0 1-.583.584H4.083a.583.583 0 0 1-.583-.584L2.917 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        )}
      </div>
      <div className="dd-sep" />
      <label className="dd-check" style={{borderBottom:'1px solid var(--border)',marginBottom:2}}>
        <SelectAllCheckbox checked={allSelected} indeterminate={someSelected} onChange={handleSelectAll} />
        <span style={{color:'var(--text-f)',fontStyle:'italic'}}>Выбрать все</span>
      </label>
      {vals.map(v => (
        <label key={v} className="dd-check">
          <input
            type="checkbox"
            checked={sel.has(v)}
            onChange={() => act('FILTER_ADD_TOGGLE_VAL', { value: v })}
          />
          {v}
        </label>
      ))}
    </div>
  )
}

function SelectAllCheckbox({ checked, indeterminate, onChange }) {
  const ref = React.useRef(null)
  React.useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate
  }, [indeterminate])
  return (
    <input
      ref={ref}
      type="checkbox"
      checked={checked}
      onChange={onChange}
      style={{ accentColor:'var(--accent)', width:13, height:13, cursor:'pointer', flexShrink:0 }}
    />
  )
}
