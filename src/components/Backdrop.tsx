import { useEffect, useRef } from 'react'

/**
 * Fundo do site:
 *  - vinheta escura nas bordas
 *  - silhueta alta e magra, desfocada, que "respira" e acompanha o mouse de leve
 *  - granulado de impressão animado + riscos de película
 *  - filtro SVG #ink-rough (bordas de tinta gasta) usado nos títulos via CSS
 */

// Ruído gerado em SVG (sem imagem externa)
const GRAIN = `url("data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'>
    <filter id='n'>
      <feTurbulence type='fractalNoise' baseFrequency='0.92' numOctaves='3' stitchTiles='stitch'/>
      <feColorMatrix values='0 0 0 0 0.05  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.35'/>
    </filter>
    <rect width='100%' height='100%' filter='url(#n)'/>
  </svg>`,
)}")`

const EASE = 0.04
const RANGE_X = 26 // px que a figura pode andar para os lados
const RANGE_Y = 10

export default function Backdrop() {
  const figRef = useRef<HTMLDivElement>(null)
  const joltRef = useRef<HTMLDivElement>(null)

  // tranco na silhueta quando o título da home "bate"
  useEffect(() => {
    const el = joltRef.current
    if (!el) return
    const onImpact = () => {
      el.classList.remove('is-jolt')
      void el.offsetWidth // reinicia a animação
      el.classList.add('is-jolt')
    }
    window.addEventListener('psy:impact', onImpact)
    return () => window.removeEventListener('psy:impact', onImpact)
  }, [])

  useEffect(() => {
    const el = figRef.current
    if (!el) return

    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }
    let raf = 0

    const onMove = (e: MouseEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2
      target.y = (e.clientY / window.innerHeight - 0.5) * 2
    }

    const tick = () => {
      current.x += (target.x - current.x) * EASE
      current.y += (target.y - current.y) * EASE
      // a figura se move ao contrário do mouse: parece que está te observando
      el.style.transform = `translate3d(${-current.x * RANGE_X}px, ${-current.y * RANGE_Y}px, 0)`
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove)
    raf = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      {/* Filtros SVG reutilizados pelo CSS */}
      <svg width="0" height="0" aria-hidden style={{ position: 'absolute' }}>
        <defs>
          <filter id="ink-rough" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <div className="bg-vignette" aria-hidden />

      {/* Silhueta original: figura alta, braços longos, sem rosto */}
      <div ref={figRef} className="bg-figure" aria-hidden>
        <div ref={joltRef} className="bg-figure__jolt">
        <svg viewBox="0 0 200 640" preserveAspectRatio="xMidYMax meet">
          <g fill="#0b0000">
            {/* cabeça levemente inclinada */}
            <ellipse cx="104" cy="58" rx="19" ry="25" transform="rotate(8 104 58)" />
            {/* pescoço */}
            <path d="M96 78 L110 78 L112 100 L94 100 Z" />
            {/* tronco estreito */}
            <path d="M66 104 Q100 92 136 104 L128 190 Q124 250 116 292 L86 292 Q78 250 74 190 Z" />
            {/* braço esquerdo, longo demais */}
            <path d="M68 106 Q56 150 54 220 Q52 300 48 372 Q47 384 52 386 Q58 384 58 372 Q64 300 70 222 Q74 170 80 120 Z" />
            {/* braço direito */}
            <path d="M134 106 Q146 152 148 222 Q150 300 154 380 Q155 392 150 394 Q144 392 144 380 Q138 300 132 222 Q128 170 122 120 Z" />
            {/* pernas longas */}
            <path d="M86 288 L100 290 L98 470 Q96 560 92 632 L80 632 Q82 560 84 470 Z" />
            <path d="M100 290 L116 288 L118 470 Q120 560 122 632 L110 632 Q106 560 104 470 Z" />
          </g>
        </svg>
        </div>
      </div>

      <div className="bg-scratches" aria-hidden />
      <div className="bg-grain" aria-hidden style={{ backgroundImage: GRAIN }} />
    </>
  )
}
