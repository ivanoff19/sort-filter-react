import React, { useState } from 'react'
import Button from '../components/Button/Button.jsx'

const VARIANTS = ['primary', 'secondary', 'outline', 'ghost']
const COLORS   = ['accent', 'neutral', 'critical']
const SIZES    = ['lg', 'md', 'sm']
const SIZE_LABELS = { lg: 'L40', md: 'M32', sm: 'S24' }
const LOADING_OPTS = [false, 'left', 'right', 'all']

const COLOR_LABELS   = { accent: 'Accent', neutral: 'Neutral', critical: 'Critical' }
const VARIANT_LABELS = { primary: 'Primary', secondary: 'Secondary', outline: 'Outline', ghost: 'Ghost' }

// ── Playground ──────────────────────────────────────
function Playground() {
  const [variant, setVariant] = useState('primary')
  const [color,   setColor]   = useState('accent')
  const [size,    setSize]    = useState('md')
  const [loading, setLoading] = useState(false)
  const [leftIcon, setLeftIcon] = useState(false)
  const [rightIcon, setRightIcon] = useState(false)
  const [disabled, setDisabled] = useState(false)
  const [counter, setCounter] = useState(false)
  const [label, setLabel] = useState('Синхронизировать')

  return (
    <div className="sb-playground">
      <div className="sb-playground-preview">
        <Button
          variant={variant} color={color} size={size}
          loading={loading} leftIcon={leftIcon} rightIcon={rightIcon}
          disabled={disabled} counter={counter ? 3 : null}
        >
          {label}
        </Button>
      </div>

      <div className="sb-playground-controls">
        <ControlGroup label="Вариант">
          {VARIANTS.map(v => (
            <SegBtn key={v} active={variant === v} onClick={() => setVariant(v)}>
              {VARIANT_LABELS[v]}
            </SegBtn>
          ))}
        </ControlGroup>

        <ControlGroup label="Цвет">
          {COLORS.map(c => (
            <SegBtn key={c} active={color === c} onClick={() => setColor(c)}>
              {COLOR_LABELS[c]}
            </SegBtn>
          ))}
        </ControlGroup>

        <ControlGroup label="Размер">
          {SIZES.map(s => (
            <SegBtn key={s} active={size === s} onClick={() => setSize(s)}>
              {SIZE_LABELS[s]}
            </SegBtn>
          ))}
        </ControlGroup>

        <ControlGroup label="Лоадер">
          {[false,'left','right','all'].map(l => (
            <SegBtn key={String(l)} active={loading === l} onClick={() => setLoading(l)}>
              {l === false ? 'Нет' : l === 'left' ? '← Лево' : l === 'right' ? 'Право →' : '⟳ Все'}
            </SegBtn>
          ))}
        </ControlGroup>

        <div className="sb-ctrl-row">
          <ControlGroup label="Иконка слева">
            <Toggle checked={leftIcon} onChange={() => setLeftIcon(v => !v)} />
          </ControlGroup>
          <ControlGroup label="Иконка справа">
            <Toggle checked={rightIcon} onChange={() => setRightIcon(v => !v)} />
          </ControlGroup>
          <ControlGroup label="Счётчик">
            <Toggle checked={counter} onChange={() => setCounter(v => !v)} />
          </ControlGroup>
          <ControlGroup label="Disabled">
            <Toggle checked={disabled} onChange={() => setDisabled(v => !v)} />
          </ControlGroup>
        </div>

        <ControlGroup label="Текст">
          <input
            className="sb-text-input"
            value={label}
            onChange={e => setLabel(e.target.value)}
          />
        </ControlGroup>
      </div>
    </div>
  )
}

function ControlGroup({ label, children }) {
  return (
    <div className="sb-ctrl-group">
      <span className="sb-ctrl-label">{label}</span>
      <div className="sb-ctrl-btns">{children}</div>
    </div>
  )
}
function SegBtn({ active, onClick, children }) {
  return (
    <button className={`sb-seg-btn${active ? ' active' : ''}`} onClick={onClick}>
      {children}
    </button>
  )
}
function Toggle({ checked, onChange }) {
  return (
    <label className="sb-toggle">
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className="sb-toggle-track" />
    </label>
  )
}

// ── States row ─────────────────────────────────────
function StatesRow({ variant, color, size = 'md' }) {
  return (
    <div className="sb-states-row">
      <Button variant={variant} color={color} size={size}>Default</Button>
      <Button variant={variant} color={color} size={size} leftIcon>+ Icon</Button>
      <Button variant={variant} color={color} size={size} rightIcon>Icon +</Button>
      <Button variant={variant} color={color} size={size} loading="left">Loading ←</Button>
      <Button variant={variant} color={color} size={size} loading="right">→ Loading</Button>
      <Button variant={variant} color={color} size={size} loading="all" />
      <Button variant={variant} color={color} size={size} disabled>Disabled</Button>
      <Button variant={variant} color={color} size={size} counter={3}>Counter</Button>
    </div>
  )
}

// ── Section ────────────────────────────────────────
function Section({ title, children }) {
  return (
    <div className="sb-section">
      <div className="sb-section-title">{title}</div>
      {children}
    </div>
  )
}

// ── Main page ──────────────────────────────────────
export default function ButtonsPage() {
  const [activeSize, setActiveSize] = useState('md')

  return (
    <div className="sb-page">
      {/* Header */}
      <div className="sb-header">
        <div>
          <div className="sb-header-title">Button</div>
          <div className="sb-header-sub">4 варианта · 3 цвета · 3 размера · 7 состояний</div>
        </div>
        <div className="sb-size-tabs">
          {SIZES.map(s => (
            <button
              key={s}
              className={`sb-size-tab${activeSize === s ? ' active' : ''}`}
              onClick={() => setActiveSize(s)}
            >
              {SIZE_LABELS[s]}
            </button>
          ))}
        </div>
      </div>

      {/* Playground */}
      <Section title="Playground">
        <Playground />
      </Section>

      {/* All variants × colors */}
      {VARIANTS.map(variant => (
        <Section key={variant} title={VARIANT_LABELS[variant]}>
          {COLORS.map(color => (
            <div key={color} className="sb-variant-row">
              <span className="sb-row-label">{COLOR_LABELS[color]}</span>
              <StatesRow variant={variant} color={color} size={activeSize} />
            </div>
          ))}
        </Section>
      ))}

      {/* Size comparison */}
      <Section title="Размеры">
        <div className="sb-size-grid">
          {SIZES.map(s => (
            <div key={s} className="sb-size-col">
              <span className="sb-size-col-label">{SIZE_LABELS[s]}</span>
              <Button variant="primary" color="accent" size={s}>Кнопка</Button>
              <Button variant="secondary" color="accent" size={s}>Кнопка</Button>
              <Button variant="outline" color="accent" size={s}>Кнопка</Button>
              <Button variant="ghost" color="accent" size={s}>Кнопка</Button>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}
