import React, { useRef, useEffect } from 'react'
import { getSortedFiltered } from '../../store/useTableStore.js'
import TableHead from './TableHead.jsx'
import TableBody from './TableBody.jsx'

function PaginationBar({ state, act, totalRows }) {
  const { currentPage, pageSize } = state
  const totalPages = Math.max(1, Math.ceil(totalRows / pageSize))
  const from = Math.min((currentPage - 1) * pageSize + 1, totalRows)
  const to = Math.min(currentPage * pageSize, totalRows)

  return (
    <div className="pagination-row">
      <span style={{fontSize:12,color:'var(--text-f)'}}>
        {totalRows > 0 ? `${from}–${to} из ${totalRows}` : 'Нет записей'}
      </span>
      <div style={{display:'flex',alignItems:'center',gap:4,marginLeft:'auto'}}>
        <span style={{fontSize:12,color:'var(--text-m)',marginRight:4}}>Строк:</span>
        <select
          className="page-size-select"
          value={pageSize}
          onChange={e => act('SET_PAGE_SIZE', { size: Number(e.target.value) })}
        >
          {[5,10,20,50].map(n => <option key={n} value={n}>{n}</option>)}
        </select>
        <button
          className="page-nav-btn"
          disabled={currentPage <= 1}
          onClick={() => act('SET_PAGE', { page: currentPage - 1 })}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 3L5 7l4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        <span style={{fontSize:12,color:'var(--text-m)',padding:'0 4px',minWidth:60,textAlign:'center'}}>
          {currentPage} / {totalPages}
        </span>
        <button
          className="page-nav-btn"
          disabled={currentPage >= totalPages}
          onClick={() => act('SET_PAGE', { page: currentPage + 1 })}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
      </div>
    </div>
  )
}

export default function TableView({ state, act }) {
  const scrollRef = useRef(null)
  const theadRef = useRef(null)
  const allRows = getSortedFiltered(state)
  const visCols = state.cols.filter(c => state.colVis[c.id])

  // Paginate
  let rows = allRows
  if (state.showPagination) {
    const { currentPage, pageSize } = state
    rows = allRows.slice((currentPage - 1) * pageSize, currentPage * pageSize)
  }

  // Sticky header shadow via IntersectionObserver
  useEffect(() => {
    const scroll = scrollRef.current
    const thead = theadRef.current
    if (!scroll || !thead) return
    const sentinel = document.createElement('div')
    sentinel.style.cssText = 'height:1px;margin-bottom:-1px;pointer-events:none;flex-shrink:0'
    scroll.insertBefore(sentinel, scroll.firstChild)
    const obs = new IntersectionObserver(
      ([entry]) => thead.classList.toggle('is-stuck', !entry.isIntersecting),
      { root: scroll, threshold: 0 }
    )
    obs.observe(sentinel)
    return () => { obs.disconnect(); sentinel.remove() }
  }, [])

  // Calculate pinned column left offsets
  const pinnedLeftMap = {}
  const pinnedIds = visCols.filter(c => state.pinnedCols.has(c.id)).map(c => c.id)
  let leftOffset = state.showRowNum ? 40 : 0
  if (state.rowMenuMode) leftOffset += 36
  pinnedIds.forEach(id => {
    pinnedLeftMap[id] = leftOffset
    leftOffset += 150
  })

  const tableWrapStyle = state.horizontalScroll ? { overflowX: 'auto' } : {}

  return (
    <div className={`table-wrap${state.horizontalScroll ? ' hscroll-mode' : ''}`}>
      <div className="table-scroll" ref={scrollRef} style={tableWrapStyle}>
        <table style={state.horizontalScroll ? { width: 'max-content', minWidth: '100%' } : {}}>
          <TableHead
            ref={theadRef}
            state={state}
            act={act}
            visCols={visCols}
            pinnedLeftMap={pinnedLeftMap}
            rows={allRows}
          />
          <TableBody
            state={state}
            act={act}
            rows={rows}
            visCols={visCols}
            pinnedLeftMap={pinnedLeftMap}
          />
        </table>
      </div>

      {/* Pagination */}
      {state.showPagination && (
        <PaginationBar state={state} act={act} totalRows={allRows.length} />
      )}

      {/* Bulk action bar */}
      {state.selectedRows.size > 0 && (
        <div className="bulk-bar">
          <span className="bulk-count">{state.selectedRows.size} выбрано</span>
          <button className="bulk-btn" onClick={() => act('CLEAR_SELECTION')}>Снять выделение</button>
          <div className="bulk-sep" />
          <button className="bulk-btn bulk-danger">Удалить</button>
        </div>
      )}
    </div>
  )
}
