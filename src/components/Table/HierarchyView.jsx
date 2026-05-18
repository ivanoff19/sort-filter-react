import React, { useState } from 'react'
import { ROWS, STATUS_CLASS } from '../../data/data.js'

export default function HierarchyView({ state, act }) {
  const [collapsed, setCollapsed] = useState(new Set())
  const visCols = state.cols.filter(c => state.colVis[c.id])

  // Build tree: dept -> subdept -> employees
  const tree = {}
  ROWS.forEach(r => {
    const d = r.dept || 'Другие'
    const s = r.subdept || 'Общий'
    if (!tree[d]) tree[d] = {}
    if (!tree[d][s]) tree[d][s] = []
    tree[d][s].push(r)
  })

  function toggle(key) {
    setCollapsed(prev => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  const depts = Object.keys(tree).sort()

  return (
    <div className="table-wrap hierarchy-wrap">
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              {visCols.map((col, i) => (
                <th key={col.id}>
                  <div className="th-inner">
                    <span className="th-sort-label">{col.label}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {depts.map(dept => {
              const deptKey = `dept:${dept}`
              const isDeptCollapsed = collapsed.has(deptKey)
              const subdepts = Object.keys(tree[dept]).sort()
              const empCount = subdepts.reduce((sum, s) => sum + tree[dept][s].length, 0)

              return (
                <React.Fragment key={dept}>
                  {/* Dept row */}
                  <tr className="hier-dept-row" onClick={() => toggle(deptKey)} style={{cursor:'pointer'}}>
                    <td colSpan={visCols.length}>
                      <div style={{display:'flex',alignItems:'center',gap:8,fontWeight:600,fontSize:13}}>
                        <span className={`row-chevron${isDeptCollapsed ? '' : ' expanded'}`}>
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M3 4.5l3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </span>
                        {dept}
                        <span style={{fontWeight:400,fontSize:11,color:'var(--text-f)',marginLeft:4}}>{empCount}</span>
                      </div>
                    </td>
                  </tr>

                  {!isDeptCollapsed && subdepts.map(subdept => {
                    const subKey = `subdept:${dept}:${subdept}`
                    const isSubCollapsed = collapsed.has(subKey)
                    const emps = tree[dept][subdept]

                    return (
                      <React.Fragment key={subdept}>
                        {/* Subdept row */}
                        <tr className="hier-sub-row" onClick={() => toggle(subKey)} style={{cursor:'pointer'}}>
                          <td colSpan={visCols.length}>
                            <div style={{display:'flex',alignItems:'center',gap:8,paddingLeft:24,fontSize:12}}>
                              <span className={`row-chevron${isSubCollapsed ? '' : ' expanded'}`}>
                                <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                                  <path d="M3 4.5l3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                              </span>
                              {subdept}
                              <span style={{fontWeight:400,fontSize:11,color:'var(--text-f)'}}>{emps.length}</span>
                            </div>
                          </td>
                        </tr>

                        {!isSubCollapsed && emps.map((emp, ei) => (
                          <tr key={ei} className="hier-emp-row">
                            {visCols.map((col, ci) => {
                              let content = emp[col.id] ?? ''
                              if (col.id === 'status' && content) {
                                const cls = STATUS_CLASS[content] || ''
                                content = <span className={`badge-status ${cls}`}>{content}</span>
                              }
                              return (
                                <td key={col.id} style={ci === 0 ? {paddingLeft:48} : {}}>
                                  {content}
                                </td>
                              )
                            })}
                          </tr>
                        ))}
                      </React.Fragment>
                    )
                  })}
                </React.Fragment>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
