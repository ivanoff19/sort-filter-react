import React, { useRef, useEffect } from 'react'
import { STATUS_CLASS } from '../../data/data.js'

export default function TableBody({ state, act, rows, visCols, pinnedLeftMap }) {
  const pinnedCount = visCols.filter(c => state.pinnedCols.has(c.id)).length
  const colCount = visCols.length + (state.showRowNum ? 1 : 0) + (state.rowMenuMode ? 2 : 0)

  if (rows.length === 0) {
    return (
      <tbody>
        <tr className="empty-row">
          <td colSpan={colCount} style={{padding:'48px 20px'}}>
            <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:12,maxWidth:280,margin:'0 auto',textAlign:'center'}}>
              <div style={{width:44,height:44,borderRadius:12,border:'1.5px solid var(--border2)',display:'flex',alignItems:'center',justifyContent:'center',color:'var(--text-f)'}}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8"/>
                  <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <div style={{fontSize:15,fontWeight:600,color:'var(--text)',marginBottom:6}}>Ничего не найдено</div>
                <div style={{fontSize:13,color:'var(--text-m)',lineHeight:1.5}}>Нет записей, соответствующих<br/>выбранным фильтрам</div>
              </div>
              <button
                onClick={() => { act('CLEAR_FILTERS'); act('SET_FORCE_EMPTY', { value: false }) }}
                style={{
                  display:'inline-flex',alignItems:'center',gap:6,height:32,padding:'0 16px',
                  background:'var(--accent)',color:'#fff',border:'none',borderRadius:6,
                  fontFamily:'inherit',fontSize:13,fontWeight:500,cursor:'pointer',transition:'background .15s'
                }}
              >
                Очистить фильтры
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    )
  }

  return (
    <tbody>
      {rows.map((row, rowIdx) => {
        const origIdx = row._origIdx
        const isSelected = state.selectedRows.has(origIdx)
        const isExpanded = state.expandedRows.has(origIdx)
        const isMenuOpen = state.openRowMenu === origIdx

        return (
          <React.Fragment key={origIdx}>
            <tr
              className={isSelected ? 'row-selected' : ''}
              style={state.expandableRows ? {cursor:'pointer'} : {}}
              onClick={state.expandableRows ? (e) => {
                if (e.target.closest('.td-sel') || e.target.closest('.td-menu') || e.target.closest('.td-delete')) return
                act('TOGGLE_ROW_EXPAND', { idx: origIdx })
              } : undefined}
            >
              {state.showRowNum && (
                <td
                  className="td-sel"
                  onClick={e => { e.stopPropagation(); act('TOGGLE_ROW_SELECT', { idx: origIdx }) }}
                >
                  <div className="td-sel-inner">
                    <span className="row-num">{rowIdx + 1}</span>
                    <input
                      type="checkbox"
                      className="row-cb"
                      checked={isSelected}
                      readOnly
                    />
                  </div>
                </td>
              )}

              {state.rowMenuMode && (
                <td className="td-menu" onClick={e => e.stopPropagation()}>
                  <div className="td-menu-inner" style={{position:'relative'}}>
                    <button
                      className="row-menu-btn"
                      onClick={e => { e.stopPropagation(); act('TOGGLE_ROW_MENU', { idx: origIdx }) }}
                      title="Действия"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="5" r="1.5" fill="currentColor"/>
                        <circle cx="12" cy="12" r="1.5" fill="currentColor"/>
                        <circle cx="12" cy="19" r="1.5" fill="currentColor"/>
                      </svg>
                    </button>
                    {isMenuOpen && (
                      <div className="row-ctx-menu">
                        <div className="row-ctx-item">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                          Редактировать
                        </div>
                        <div className="row-ctx-item">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="9" y="9" width="13" height="13" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" stroke="currentColor" strokeWidth="1.5"/></svg>
                          Копировать
                        </div>
                        <div className="row-ctx-sep" />
                        <div className="row-ctx-item" style={{color:'var(--red)'}}>
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1.75 3.5h10.5M5.25 3.5V2.333a.583.583 0 0 1 .583-.583h2.334a.583.583 0 0 1 .583.583V3.5M11.083 3.5l-.583 7.583a.583.583 0 0 1-.583.584H4.083a.583.583 0 0 1-.583-.584L2.917 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                          Удалить
                        </div>
                      </div>
                    )}
                  </div>
                </td>
              )}

              {visCols.map((col, colIdx) => {
                const isPinned = state.pinnedCols.has(col.id)
                const isLastPinned = isPinned && colIdx === pinnedCount - 1
                const isErr  = state.errorCells?.[origIdx]?.includes(col.id)
                const isWarn = state.warnCells?.[origIdx]?.includes(col.id)
                const isOk   = state.okCells?.[origIdx]?.includes(col.id)
                const cellCls = isErr ? ' cell-error' : isWarn ? ' cell-warn' : isOk ? ' cell-ok' : ''

                const tdStyle = isPinned ? {
                  position: 'sticky',
                  left: pinnedLeftMap[col.id] ?? 0,
                  zIndex: 5,
                  background: 'var(--surf)',
                } : {}

                let content = row[col.id] ?? ''

                // Special rendering for status
                if (col.id === 'status' && content) {
                  const cls = STATUS_CLASS[content] || ''
                  content = <span className={`badge-status ${cls}`}>{content}</span>
                }

                // For expandable rows, add chevron in first data col
                if (state.expandableRows && colIdx === 0) {
                  content = (
                    <div className="td-fio-inner">
                      <span className={`row-chevron${isExpanded ? ' expanded' : ''}`}>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M3 4.5l3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                      {content}
                    </div>
                  )
                }

                return (
                  <td
                    key={col.id}
                    className={`${isPinned ? 'pinned-col' : ''}${isLastPinned ? ' pin-shadow' : ''}${cellCls}`}
                    style={tdStyle}
                  >
                    {content}
                  </td>
                )
              })}

              {state.rowMenuMode && (
                <td className="td-delete" onClick={e => e.stopPropagation()}>
                  <button className="row-delete-btn" title="Удалить">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1.75 3.5h10.5M5.25 3.5V2.333a.583.583 0 0 1 .583-.583h2.334a.583.583 0 0 1 .583.583V3.5M11.083 3.5l-.583 7.583a.583.583 0 0 1-.583.584H4.083a.583.583 0 0 1-.583-.584L2.917 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </button>
                </td>
              )}
            </tr>

            {/* Expandable detail row */}
            {state.expandableRows && isExpanded && (
              <tr className="row-detail-row">
                <td colSpan={colCount}>
                  <div className="row-detail-inner">
                    <div className="row-detail-error">{row.dept} · {row.status}</div>
                    <div className="row-detail-chips">
                      <div className="row-detail-chip"><span className="row-detail-label">ФИО</span>{row.fio}</div>
                      <div className="row-detail-chip"><span className="row-detail-label">Дата</span>{row.date}</div>
                      <div className="row-detail-chip"><span className="row-detail-label">Категория</span>{row.category}</div>
                      <div className="row-detail-chip"><span className="row-detail-label">Email</span>{row.email || '—'}</div>
                      <div className="row-detail-chip"><span className="row-detail-label">Телефон</span>{row.phone || '—'}</div>
                      <div className="row-detail-chip"><span className="row-detail-label">ИНН</span>{row.inn || '—'}</div>
                    </div>
                  </div>
                </td>
              </tr>
            )}
          </React.Fragment>
        )
      })}
    </tbody>
  )
}
