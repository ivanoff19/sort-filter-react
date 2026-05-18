import React, { useState, useEffect, useCallback, useRef } from 'react'
import { useTableStore } from './store/useTableStore.js'
import StateSidebar from './components/Sidebar/StateSidebar.jsx'
import Toolbar from './components/Toolbar/Toolbar.jsx'
import TableView from './components/Table/TableView.jsx'
import HierarchyView from './components/Table/HierarchyView.jsx'
import FilterSidebar from './components/FilterSidebar/FilterSidebar.jsx'
import ButtonsPage from './pages/ButtonsPage.jsx'

const MODES = [
  { id: 'table', label: 'Таблица', icon: (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <rect x="1" y="1" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M1 5h14M1 9h14M5 5v9M11 5v9" stroke="currentColor" strokeWidth="1.4"/>
    </svg>
  )},
  { id: 'buttons', label: 'Кнопки', icon: (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <rect x="1" y="4" width="14" height="8" rx="2.5" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M6 8h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  )},
]

export default function App() {
  const { state, act } = useTableStore()
  const [isDark, setIsDark] = useState(
    () => document.documentElement.getAttribute('data-theme') === 'dark'
  )
  const [appMode, setAppMode] = useState('table')
  const [modeDropOpen, setModeDropOpen] = useState(false)
  const modeDropRef = useRef(null)

  // Close mode dropdown on outside click
  useEffect(() => {
    function onDocClick(e) {
      if (!e.target.closest('.mode-switcher')) setModeDropOpen(false)
    }
    document.addEventListener('click', onDocClick)
    return () => document.removeEventListener('click', onDocClick)
  }, [])

  function toggleTheme() {
    const next = !isDark
    setIsDark(next)
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light')
    localStorage.setItem('hfl-theme', next ? 'dark' : 'light')
  }

  // Close all dropdowns on outside click
  const layoutRef = useRef(null)
  useEffect(() => {
    function onDocClick(e) {
      const inSettings = e.target.closest('.settings-wrap')
      const inSortWrap = e.target.closest('.sort-panel-wrap')
      const inFilterAdd = e.target.closest('.filter-add-wrap')
      const inColFilter = e.target.closest('.col-filter-dropdown') || e.target.closest('.th-filter-btn')
      const inRowMenu = e.target.closest('.td-menu-inner')

      if (!inSettings && (state.settingsOpen || state.colVisOpen)) {
        act('CLOSE_ALL')
        return
      }
      if (!inSortWrap && state.sortPanelOpen) {
        act('SET_SORT_PANEL_OPEN', { value: false })
      }
      if (!inFilterAdd && state.filterAddOpen) {
        act('SET_FILTER_ADD_OPEN', { value: false })
      }
      if (!inColFilter && state.colFilterOpen) {
        act('CLOSE_COL_FILTER')
      }
      if (!inRowMenu && state.openRowMenu !== null) {
        act('TOGGLE_ROW_MENU', { idx: -1 }) // closes by setting to null via -1 mismatch
      }
    }
    document.addEventListener('click', onDocClick)
    return () => document.removeEventListener('click', onDocClick)
  }, [state.settingsOpen, state.colVisOpen, state.sortPanelOpen, state.filterAddOpen, state.colFilterOpen, state.openRowMenu, act])

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header className="page-header">
        <img src="/hflabs-logo.svg" className="page-logo" alt="HFLabs" />
        <span className="page-header-title">Sort &amp; Filter Proto</span>
        {/* Mode switcher */}
        <div className="mode-switcher" ref={modeDropRef}>
          <button
            className="mode-switcher-btn"
            onClick={e => { e.stopPropagation(); setModeDropOpen(o => !o) }}
          >
            {MODES.find(m => m.id === appMode)?.icon}
            <span>{MODES.find(m => m.id === appMode)?.label}</span>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" style={{ opacity: 0.6 }}>
              <path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          {modeDropOpen && (
            <div className="mode-switcher-drop" onClick={e => e.stopPropagation()}>
              {MODES.map(m => (
                <div
                  key={m.id}
                  className={`mode-switcher-item${appMode === m.id ? ' active' : ''}`}
                  onClick={() => { setAppMode(m.id); setModeDropOpen(false) }}
                >
                  {m.icon}
                  <span>{m.label}</span>
                  {appMode === m.id && (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ marginLeft: 'auto' }}>
                      <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <span className="page-header-powered">Prototype v2</span>
        <button className="theme-toggle" onClick={toggleTheme}>
          {isDark ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
          <span className="theme-toggle-label">{isDark ? 'Светлая' : 'Тёмная'}</span>
        </button>
      </header>

      {/* Layout */}
      <div className="layout" ref={layoutRef} style={{ flex: 1, overflow: 'hidden' }}>
        {appMode === 'table' ? (
          <>
            <StateSidebar state={state} act={act} />
            <div className="main">
              <Toolbar state={state} act={act} />
              {state.activeView === 'hierarchy' ? (
                <HierarchyView state={state} act={act} />
              ) : (
                <TableView state={state} act={act} />
              )}
            </div>
            <FilterSidebar state={state} act={act} />
          </>
        ) : (
          <ButtonsPage />
        )}
      </div>
    </div>
  )
}
