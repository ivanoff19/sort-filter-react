import React, { useEffect, useRef } from 'react'
import { COLS_DEFAULT, ROWS } from '../../data/data.js'

function uniqueVals(field) {
  return [...new Set(ROWS.map(r => r[field]))].filter(Boolean).sort()
}

function SelectAllCheckbox({ checked, indeterminate, onChange }) {
  const ref = useRef(null)
  useEffect(() => {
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

export default function ColFilterDropdown({ state, act }) {
  const { colFilterOpen, colFilterDraft } = state
  const ref = useRef(null)

  // Position below the anchor (chip or header button)
  useEffect(() => {
    if (!ref.current) return
    const anchorRect = state.colFilterAnchorRect
    if (anchorRect) {
      ref.current.style.top = (anchorRect.bottom + 4) + 'px'
      ref.current.style.left = anchorRect.left + 'px'
      return
    }
    const btn = document.querySelector(`.th-filter-btn[data-col="${colFilterOpen}"]`)
    if (!btn) return
    const rect = btn.getBoundingClientRect()
    ref.current.style.top = (rect.bottom + 4) + 'px'
    ref.current.style.left = rect.left + 'px'
  }, [colFilterOpen, state.colFilterAnchorRect])

  const col = COLS_DEFAULT.find(c => c.id === colFilterOpen)
  const vals = uniqueVals(colFilterOpen)
  const sel = colFilterDraft?.sel || new Set()
  const existingFilter = state.filters.find(f => f.field === colFilterOpen)

  const allSelected = vals.length > 0 && vals.every(v => sel.has(v))
  const someSelected = !allSelected && vals.some(v => sel.has(v))

  function handleSelectAll() {
    if (allSelected) {
      vals.forEach(v => { if (sel.has(v)) act('COL_FILTER_TOGGLE_VAL', { value: v }) })
    } else {
      vals.forEach(v => { if (!sel.has(v)) act('COL_FILTER_TOGGLE_VAL', { value: v }) })
    }
  }

  return (
    <div
      ref={ref}
      className="col-filter-dropdown"
      style={{ position: 'fixed', zIndex: 300, minWidth: 180 }}
      onClick={e => e.stopPropagation()}
    >
      <div className="dd-head" style={{ padding: '8px 12px', borderBottom: '1px solid var(--border)' }}>
        <span className="dd-head-label">{col?.label}</span>
        <button
          style={{
            background:'none', border:'none', cursor:'pointer', color: existingFilter ? 'var(--text-m)' : 'var(--text-f)',
            padding:'2px', borderRadius:4, display:'flex', alignItems:'center', transition:'color .1s',
            opacity: existingFilter ? 1 : 0.3,
          }}
          disabled={!existingFilter}
          title="Сбросить фильтр"
          onClick={() => { act('REMOVE_FILTER_FIELD', { field: colFilterOpen }); act('CLOSE_COL_FILTER') }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1.75 3.5h10.5M5.25 3.5V2.333a.583.583 0 0 1 .583-.583h2.334a.583.583 0 0 1 .583.583V3.5M11.083 3.5l-.583 7.583a.583.583 0 0 1-.583.584H4.083a.583.583 0 0 1-.583-.584L2.917 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
      </div>
      <label className="dd-check" style={{borderBottom:'1px solid var(--border)',marginBottom:2}}>
        <SelectAllCheckbox checked={allSelected} indeterminate={someSelected} onChange={handleSelectAll} />
        <span style={{color:'var(--text-f)',fontStyle:'italic'}}>Выбрать все</span>
      </label>
      {vals.map(v => (
        <label key={v} className="dd-check">
          <input
            type="checkbox"
            checked={sel.has(v)}
            onChange={() => act('COL_FILTER_TOGGLE_VAL', { value: v })}
          />
          {v}
        </label>
      ))}
      <div className="dd-foot">
        <button className="dd-cancel" style={{flex:1,textAlign:'center'}} onClick={() => act('CLOSE_COL_FILTER')}>Закрыть</button>
      </div>
    </div>
  )
}
