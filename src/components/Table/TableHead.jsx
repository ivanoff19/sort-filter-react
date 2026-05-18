import React, { forwardRef, useRef, useEffect } from 'react'
import { ROWS } from '../../data/data.js'

function uniqueVals(field) {
  return [...new Set(ROWS.map(r => r[field]))].filter(Boolean).sort()
}

const TableHead = forwardRef(function TableHead({ state, act, visCols, pinnedLeftMap, rows }, ref) {
  const pinnedCount = visCols.filter(c => state.pinnedCols.has(c.id)).length
  const masterCbRef = useRef(null)

  const visibleIndices = rows ? rows.map(r => r._origIdx) : []
  const selectedCount = visibleIndices.filter(i => state.selectedRows.has(i)).length
  const allSelected = visibleIndices.length > 0 && selectedCount === visibleIndices.length
  const someSelected = selectedCount > 0 && !allSelected

  useEffect(() => {
    if (masterCbRef.current) {
      masterCbRef.current.indeterminate = someSelected
    }
  }, [someSelected])

  return (
    <thead ref={ref}>
      <tr>
        {state.showRowNum && (
          <th className="th-sel">
            <div className="th-inner">
              <input
                ref={masterCbRef}
                type="checkbox"
                style={{ accentColor:'var(--accent)', width:14, height:14, cursor:'pointer' }}
                checked={allSelected}
                onChange={() => act('SELECT_ALL_ROWS', { indices: visibleIndices })}
              />
            </div>
          </th>
        )}
        {state.rowMenuMode && (
          <th style={{width:36, padding:0}} />
        )}
        {visCols.map((col, colIdx) => {
          const sort = state.sorts.find(s => s.field === col.id)
          const hasFilter = !!state.filters.find(f => f.field === col.id)
          const isPinned = state.pinnedCols.has(col.id)
          const isLastPinned = isPinned && colIdx === pinnedCount - 1
          const errorCount = state.errorCells
            ? Object.values(state.errorCells).filter(arr => arr.includes(col.id)).length
            : 0

          const thStyle = isPinned ? {
            position: 'sticky',
            left: pinnedLeftMap[col.id] ?? 0,
            zIndex: 15,
            background: 'var(--surf2)',
          } : {}

          return (
            <th
              key={col.id}
              className={`${sort ? 'th-sorted' : ''}${isPinned ? ' pinned-col' : ''}${isLastPinned ? ' pin-shadow' : ''}`}
              style={thStyle}
            >
              <div className="th-inner">
                <div
                  className="th-sort"
                  onClick={() => act('TOGGLE_COL_SORT', { colId: col.id })}
                >
                  <span className="th-sort-label">{col.label}</span>
                  {errorCount > 0 && (
                    <span className="th-error-badge">{errorCount}</span>
                  )}
                  <span className="sort-arrow" style={{ visibility: sort ? 'visible' : 'hidden' }}>
                    {sort ? (sort.dir === 'asc' ? '↑' : '↓') : '↑'}
                  </span>
                </div>
                <button
                  className={`th-filter-btn${hasFilter ? ' has-filter' : ''}`}
                  data-col={col.id}
                  onClick={e => {
                    e.stopPropagation()
                    if (state.colFilterOpen === col.id) {
                      act('CLOSE_COL_FILTER')
                    } else {
                      act('OPEN_COL_FILTER', { colId: col.id })
                    }
                  }}
                  title={`Фильтр: ${col.label}`}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <path d="M2 4.6C2 4.04 2 3.76 2.11 3.55C2.20 3.36 2.36 3.20 2.55 3.11C2.76 3 3.04 3 3.6 3H20.4C20.96 3 21.24 3 21.45 3.11C21.64 3.20 21.80 3.36 21.89 3.55C22 3.76 22 4.04 22 4.6V5.27C22 5.54 22 5.67 21.97 5.80C21.94 5.91 21.89 6.01 21.83 6.11C21.75 6.21 21.65 6.30 21.45 6.48L15.05 12.02C14.85 12.20 14.75 12.29 14.67 12.39C14.61 12.49 14.56 12.59 14.53 12.70C14.50 12.83 14.50 12.96 14.50 13.23V18.46C14.50 18.65 14.50 18.75 14.47 18.84C14.44 18.91 14.40 18.98 14.34 19.03C14.27 19.09 14.18 19.13 13.99 19.20L10.60 20.56C10.23 20.71 10.05 20.78 9.90 20.75C9.77 20.72 9.66 20.65 9.58 20.54C9.50 20.41 9.50 20.21 9.50 19.82V13.23C9.50 12.96 9.50 12.83 9.47 12.70C9.44 12.59 9.39 12.49 9.33 12.39C9.25 12.29 9.15 12.20 8.95 12.02L2.55 6.48C2.35 6.30 2.25 6.21 2.17 6.11C2.11 6.01 2.06 5.91 2.03 5.80C2 5.67 2 5.54 2 5.27V4.6Z"
                      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                      fill={hasFilter ? 'currentColor' : 'none'}
                    />
                  </svg>
                </button>
              </div>
            </th>
          )
        })}
        {state.rowMenuMode && (
          <th style={{width:44, padding:0}} />
        )}
      </tr>
    </thead>
  )
})

export default TableHead
