import { useEffect, useMemo, useRef, useState } from 'react'
import { GLITCH_FONTS } from '../data/brand'

/**
 * Título da home com entrada "projetor quebrado":
 *  1. letras surgem fora de ordem, piscando, fatiadas e com fantasmas
 *  2. todas "batem" no lugar → a tela treme e dá um corte preto
 *  3. depois disso, de tempos em tempos uma letra é possuída:
 *     troca de fonte, desloca e volta (eco do loader)
 */

const START = 350 // ms antes da primeira letra
const STEP = 115 // intervalo entre letras
const JITTER = 70 // variação aleatória no intervalo
const DURATION = 1150 // duração da entrada de cada letra
const IMPACT_AT = 0.62 // ponto da animação em que a letra "bate"

// embaralha a ordem de entrada (determinístico por render)
function shuffledOrder(n: number) {
  const idx = Array.from({ length: n }, (_, i) => i)
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[idx[i], idx[j]] = [idx[j], idx[i]]
  }
  const order = new Array<number>(n)
  idx.forEach((letter, pos) => (order[letter] = pos))
  return order
}

interface Props {
  text: string
  /** chamado no momento do impacto final (ms desde a montagem) */
  onImpact?: () => void
}

export default function PosterTitle({ text, onImpact }: Props) {
  const letters = text.split('')

  const delays = useMemo(() => {
    const order = shuffledOrder(letters.length)
    return order.map((pos) => START + pos * STEP + Math.round((Math.random() - 0.5) * JITTER))
  }, [text]) // eslint-disable-line react-hooks/exhaustive-deps

  const impactAt = Math.max(...delays) + DURATION * IMPACT_AT

  const [landed, setLanded] = useState(false)
  const [possessed, setPossessed] = useState<{ i: number; font: string } | null>(null)
  const impactRef = useRef(onImpact)
  impactRef.current = onImpact

  // impacto final
  useEffect(() => {
    const t = window.setTimeout(() => {
      setLanded(true)
      impactRef.current?.()
    }, impactAt)
    return () => window.clearTimeout(t)
  }, [impactAt])

  // possessões aleatórias depois que tudo assentou
  useEffect(() => {
    if (!landed) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let alive = true
    let timer = 0

    const haunt = () => {
      if (!alive) return
      const i = Math.floor(Math.random() * letters.length)
      if (letters[i] === '.') {
        timer = window.setTimeout(haunt, 400)
        return
      }
      // 3–5 trocas rápidas de fonte e volta
      const swaps = 3 + Math.floor(Math.random() * 3)
      let n = 0
      const swap = () => {
        if (!alive) return
        if (n < swaps) {
          setPossessed({ i, font: GLITCH_FONTS[Math.floor(Math.random() * GLITCH_FONTS.length)] })
          n += 1
          timer = window.setTimeout(swap, 70 + Math.random() * 60)
        } else {
          setPossessed(null)
          timer = window.setTimeout(haunt, 2200 + Math.random() * 3800)
        }
      }
      swap()
    }

    timer = window.setTimeout(haunt, 1800)
    return () => {
      alive = false
      window.clearTimeout(timer)
    }
  }, [landed, letters.length]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <h1 className={`t-poster poster__title${landed ? ' is-landed' : ''}`} aria-label={text}>
      {letters.map((ch, i) => {
        const isPossessed = possessed?.i === i
        return (
          <span
            key={i}
            aria-hidden
            data-ch={ch}
            className={`ch${isPossessed ? ' is-possessed' : ''}`}
            style={{ animationDelay: `${delays[i]}ms`, animationDuration: `${DURATION}ms` }}
          >
            <span className="ch__glyph">{ch}</span>
            {isPossessed && (
              <span className="ch__swap" style={{ fontFamily: `"${possessed.font}", sans-serif` }}>
                {ch}
              </span>
            )}
          </span>
        )
      })}
    </h1>
  )
}
