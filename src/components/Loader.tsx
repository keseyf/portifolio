import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { BRAND, GLITCH_FONTS } from '../data/brand'

const NAME = BRAND
const FINAL_FONT = 'Archivo Black'

// Fontes que ficam alternando em cada letra durante o carregamento
const FONTS = GLITCH_FONTS

const TICK = 150
const SETTLE_START = 1800 // quando a primeira letra assenta na fonte final
const SETTLE_STEP = 130 // atraso entre cada letra assentando
const FADE_AT = SETTLE_START + NAME.length * SETTLE_STEP + 500
const DONE_AT = FADE_AT + 600

const randomFont = () => FONTS[Math.floor(Math.random() * FONTS.length)]

export default function Loader({ onDone }: { onDone: () => void }) {
  const [fonts, setFonts] = useState<string[]>(() => NAME.split('').map(randomFont))
  const [settled, setSettled] = useState(false)
  const [fading, setFading] = useState(false)
  const doneRef = useRef(onDone)
  doneRef.current = onDone

  useEffect(() => {
    const start = performance.now()
    const interval = window.setInterval(() => {
      const elapsed = performance.now() - start
      setFonts(
        NAME.split('').map((_, i) =>
          elapsed >= SETTLE_START + i * SETTLE_STEP ? FINAL_FONT : randomFont(),
        ),
      )
      if (elapsed >= SETTLE_START + NAME.length * SETTLE_STEP) setSettled(true)
    }, TICK)
    const fade = window.setTimeout(() => setFading(true), FADE_AT)
    const done = window.setTimeout(() => doneRef.current(), DONE_AT)

    // trava o scroll enquanto o loader está na tela
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.clearInterval(interval)
      window.clearTimeout(fade)
      window.clearTimeout(done)
      document.body.style.overflow = prevOverflow
    }
  }, [])

  // Portal no <body>: assim o `fixed` sempre cobre a janela inteira.
  return createPortal(
    <div className={`loader${fading ? ' is-fading' : ''}`} aria-label={`Loading ${NAME}`}>
      <div className="loader__name" aria-hidden style={settled ? { filter: 'url(#ink-rough)' } : undefined}>
        {NAME.split('').map((letter, i) => (
          <span key={i} style={{ fontFamily: `"${fonts[i]}", sans-serif`, fontWeight: 800 }}>
            {letter}
          </span>
        ))}
      </div>
      <div className="loader__bar">
        <div style={{ animationDuration: `${FADE_AT}ms` }} />
      </div>
      <p className="t-label loader__label">carregando</p>
    </div>,
    document.body,
  )
}
