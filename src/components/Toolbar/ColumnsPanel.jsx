import React from 'react'
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

const PIN_SVG = (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
    <path d="M8 10v4.67M5.33 4.87V6.29c0 .14 0 .20-.01.27a1 1 0 0 1-.07.27.9.9 0 0 1-.16.23L4.05 8.27C3.61 8.82 3.39 9.1 3.39 9.33c0 .2.09.39.25.52.18.15.54.15 1.25.15h6.23c.71 0 1.06 0 1.24-.15.16-.13.25-.32.25-.52 0-.23-.23-.51-.67-1.06L10.9 6.97a.9.9 0 0 1-.16-.23 1 1 0 0 1-.07-.27c-.01-.07-.01-.13-.01-.27V4.87c0-.08 0-.12.004-.15A.9.9 0 0 1 10.69 4.62l.67-1.68c.2-.49.29-.73.25-.93a.75.75 0 0 0-.33-.42C11.06 1.33 10.8 1.33 10.27 1.33H5.73c-.53 0-.79 0-.96.11a.75.75 0 0 0-.33.42c-.04.2.05.44.25.93l.67 1.68c.04.09.06.13.07.17.01.03.01.06.01.09L5.33 4.87Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const DRAG_HANDLE = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M4 3h1M4 7h1M4 11h1M9 3h1M9 7h1M9 11h1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
)

const EYE_OPEN = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M1 8C2.2 5.5 4.8 3.5 8 3.5C11.2 3.5 13.8 5.5 15 8C13.8 10.5 11.2 12.5 8 12.5C4.8 12.5 2.2 10.5 1 8Z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.4"/>
  </svg>
)

const EYE_CLOSED = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M1 8C2.2 5.5 4.8 3.5 8 3.5C11.2 3.5 13.8 5.5 15 8C13.8 10.5 11.2 12.5 8 12.5C4.8 12.5 2.2 10.5 1 8Z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2.5 2.5L13.5 13.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
)

function SortableRow({ col, isVisible, isPinned, onToggleVis, onTogglePin }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: col.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 999 : 'auto',
    position: 'relative',
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`sp-colvis-row${isVisible ? '' : ' hidden-col'}${isPinned ? ' is-pinned' : ''}`}
    >
      <span className="sp-colvis-drag" {...attributes} {...listeners}>
        {DRAG_HANDLE}
      </span>
      <span className="sp-colvis-name">{col.label}</span>
      {isVisible && (
        <button
          className={`sp-colpin-btn${isPinned ? ' pinned' : ''}`}
          title={isPinned ? 'Открепить' : 'Закрепить'}
          onClick={e => { e.stopPropagation(); onTogglePin(col.id) }}
        >
          {PIN_SVG}
        </button>
      )}
      <button
        className={`sp-colvis-eye${isVisible ? '' : ' hidden'}`}
        onClick={e => { e.stopPropagation(); onToggleVis(col.id) }}
      >
        {isVisible ? EYE_OPEN : EYE_CLOSED}
      </button>
    </div>
  )
}

export default function ColumnsPanel({ state, act }) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 4 },
    })
  )

  function handleDragEnd(event) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = state.cols.findIndex(c => c.id === active.id)
    const newIndex = state.cols.findIndex(c => c.id === over.id)
    const newCols = arrayMove(state.cols, oldIndex, newIndex)
    act('REORDER_COLS', { newCols, srcId: active.id })
  }

  return (
    <div className="sp-colvis-panel" onClick={e => e.stopPropagation()}>
      <div className="sp-colvis-header">
        <button className="sp-colvis-back" onClick={() => act('SET_COL_VIS_OPEN', { value: false })}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        Колонки
        <button
          style={{
            marginLeft:'auto', background:'none', border:'none', cursor:'pointer',
            fontSize:13, color:'var(--text-f)', padding:'2px 6px', borderRadius:4, transition:'color .1s',
          }}
          onMouseOver={e => e.target.style.color = 'var(--accent)'}
          onMouseOut={e => e.target.style.color = 'var(--text-f)'}
          onClick={() => act('RESET_COLS')}
        >
          По умолчанию
        </button>
      </div>

      <div className="sp-colvis-list">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={state.cols.map(c => c.id)}
            strategy={verticalListSortingStrategy}
          >
            {state.cols.map(col => {
              const isVisible = !!state.colVis[col.id]
              const isPinned = isVisible && state.pinnedCols.has(col.id)
              return (
                <SortableRow
                  key={col.id}
                  col={col}
                  isVisible={isVisible}
                  isPinned={isPinned}
                  onToggleVis={id => act('TOGGLE_COL_VIS', { colId: id })}
                  onTogglePin={id => act('TOGGLE_PIN', { colId: id })}
                />
              )
            })}
          </SortableContext>
        </DndContext>
      </div>
    </div>
  )
}
