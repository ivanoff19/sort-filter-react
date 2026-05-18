import React from 'react'
import './Button.css'

// Spinner — matches Figma: track opacity 0.3, arc strokeWidth 1.8, round caps
function Spinner({ size = 16 }) {
  return (
    <svg
      className="btn-spinner"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Track — full circle, faint */}
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.8" strokeLinecap="round"/>
      {/* Active arc — quarter circle */}
      <path d="M12 2 A10 10 0 0 1 22 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  )
}

// Icon placeholder — thin circle, matches Figma "actual-circle" strokeWidth 1.2
function Icon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.2"/>
    </svg>
  )
}

/**
 * Button component matching Figma UI-KIT
 *
 * variant: 'primary' | 'secondary' | 'outline' | 'ghost'
 * color:   'accent' | 'neutral' | 'critical'
 * size:    'lg' (L40) | 'md' (M32) | 'sm' (S24)
 * loading: false | 'left' | 'right' | 'all'
 * leftIcon: true | false
 * rightIcon: true | false
 * disabled: bool
 * counter: number | null
 */
export default function Button({
  variant = 'primary',
  color = 'accent',
  size = 'md',
  loading = false,
  leftIcon = false,
  rightIcon = false,
  disabled = false,
  counter = null,
  children = 'Кнопка',
  onClick,
  className = '',
}) {
  // L40=24px, M32=20px, S24=18px — exact Figma values
  const iconSize = size === 'lg' ? 24 : size === 'md' ? 20 : 18
  const spinnerSize = size === 'lg' ? 24 : size === 'md' ? 20 : 18

  const showLeftIcon = leftIcon && loading !== 'left' && loading !== 'all'
  const showRightIcon = rightIcon && loading !== 'right' && loading !== 'all'
  const showLeftSpinner = loading === 'left' || loading === 'all'
  const showRightSpinner = loading === 'right' || loading === 'all'

  const cls = [
    'hfl-btn',
    `hfl-btn--${variant}`,
    `hfl-btn--${color}`,
    `hfl-btn--${size}`,
    disabled ? 'hfl-btn--disabled' : '',
    loading ? 'hfl-btn--loading' : '',
    className,
  ].filter(Boolean).join(' ')

  return (
    <button
      className={cls}
      disabled={disabled}
      onClick={onClick}
    >
      {(showLeftIcon || showLeftSpinner) && (
        <span className="hfl-btn__icon hfl-btn__icon--left">
          {showLeftSpinner ? <Spinner size={spinnerSize} /> : <Icon size={iconSize} />}
        </span>
      )}

      {loading !== 'all' && (
        <span className="hfl-btn__label">{children}</span>
      )}

      {loading === 'all' && (
        <span className="hfl-btn__icon">
          <Spinner size={spinnerSize} />
        </span>
      )}

      {(showRightIcon || showRightSpinner) && (
        <span className="hfl-btn__icon hfl-btn__icon--right">
          {showRightSpinner ? <Spinner size={spinnerSize} /> : <Icon size={iconSize} />}
        </span>
      )}

      {counter != null && (
        <span className="hfl-btn__counter">{counter}</span>
      )}
    </button>
  )
}
