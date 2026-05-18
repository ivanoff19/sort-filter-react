import React from 'react'
import { COLS_DEFAULT } from '../../data/data.js'

export default function SortPanel({ state, act }) {
  const availableCols = COLS_DEFAULT.filter(c => !state.sorts.find(s => s.field === c.id))

  return (
    <div className="sort-panel" onClick={e => e.stopPropagation()}>
      <div className="sort-panel-header">
        <span className="sort-panel-title">Сортировка</span>
        {state.sorts.length > 0 && (
          <button className="sort-clear-btn" onClick={() => act('CLEAR_SORTS')} title="Очистить все">
            <svg width="15" height="15" viewBox="0 0 14 14" fill="none"><path d="M1.75 3.5h10.5M5.25 3.5V2.333a.583.583 0 0 1 .583-.583h2.334a.583.583 0 0 1 .583.583V3.5M11.083 3.5l-.583 7.583a.583.583 0 0 1-.583.584H4.083a.583.583 0 0 1-.583-.584L2.917 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        )}
      </div>

      {state.sorts.length === 0 && (
        <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:8,padding:'16px 0 8px',color:'var(--text-f)'}}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" style={{opacity:.45}}>
            <path d="M6 12H18M3 6H21M9 18H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span style={{fontSize:12}}>Нет сортировки</span>
        </div>
      )}

      {state.sorts.map((s, idx) => (
        <div key={s.field} className="sort-row">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{color:'var(--text-f)',flexShrink:0}}>
            <path d="M4 3h1M4 7h1M4 11h1M9 3h1M9 7h1M9 11h1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <select
            className="sort-select"
            value={s.field}
            onChange={e => {
              const newField = e.target.value
              act('UPDATE_SORT', { field: s.field, key: 'field', value: newField })
            }}
          >
            <option value={s.field}>{COLS_DEFAULT.find(c => c.id === s.field)?.label}</option>
            {availableCols.map(c => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
          <select
            className="sort-select"
            value={s.dir}
            onChange={e => act('UPDATE_SORT', { field: s.field, key: 'dir', value: e.target.value })}
          >
            <option value="asc">По возрастанию (А→Я)</option>
            <option value="desc">По убыванию (Я→А)</option>
          </select>
          <button className="sort-row-del" onClick={() => act('REMOVE_SORT', { field: s.field })}>
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><path d="M3 3l9 9M12 3l-9 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
          </button>
        </div>
      ))}

      <button
        className="sort-add-btn"
        onClick={() => {
          const cols = COLS_DEFAULT.filter(c => !state.sorts.find(s => s.field === c.id))
          if (cols.length > 0) act('ADD_SORT', { field: cols[0].id })
        }}
        disabled={availableCols.length === 0}
        style={{ opacity: availableCols.length === 0 ? 0.4 : 1 }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
        Добавить условие
      </button>
    </div>
  )
}
