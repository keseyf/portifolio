import { useState } from 'react'
import { applyTheme, getSavedTheme, type Theme } from '../theme'

/** Interruptor fixo no canto: Sensitive content ON (vermelho) / OFF (preto). */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(getSavedTheme)
  const on = theme === 'red'

  const toggle = () => {
    const next: Theme = on ? 'dark' : 'red'
    setTheme(next)
    applyTheme(next)
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={toggle}
      className="theme-toggle"
      title={on ? 'Desligar o vermelho (modo escuro)' : 'Ligar o vermelho'}
    >
      <span className="theme-toggle__label">Sensitive content</span>
      <span className={`theme-toggle__track${on ? ' is-on' : ''}`} aria-hidden>
        <span className="theme-toggle__knob" />
      </span>
      <span className="theme-toggle__state">{on ? 'ON' : 'OFF'}</span>
    </button>
  )
}
