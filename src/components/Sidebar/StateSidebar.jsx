import React from 'react'
import { PRESET_STATES } from '../../data/data.js'

export default function StateSidebar({ state, act }) {
  return (
    <div className="state-bar">
      {/* View switcher */}
      <div className="state-bar-title">Вид</div>
      <button
        className={`state-btn${state.activeView === 'table' ? ' active' : ''}`}
        onClick={() => act('SET_ACTIVE_VIEW', { view: 'table' })}
      >
        <strong>Таблица</strong>
        <span>Плоский список</span>
      </button>
      <button
        className={`state-btn${state.activeView === 'hierarchy' ? ' active' : ''}`}
        onClick={() => act('SET_ACTIVE_VIEW', { view: 'hierarchy' })}
      >
        <strong>Иерархия</strong>
        <span>Группировка по отделам</span>
      </button>

      <div className="state-bar-sep" />
      <div className="state-bar-title">Состояния</div>

      {PRESET_STATES.map((ps, i) => (
        <button
          key={i}
          className={`state-btn${state.activeState === i ? ' active' : ''}`}
          onClick={() => act('APPLY_PRESET', { index: i })}
        >
          <strong>{ps.label}</strong>
          <span>{ps.desc}</span>
        </button>
      ))}
    </div>
  )
}
