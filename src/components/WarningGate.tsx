import { useEffect, useRef, useState } from 'react'
import { applyTheme, getSavedTheme, type Theme } from '../theme'

const SEEN_KEY = 'psy-warning-seen'

/** Já viu o aviso nesta visita (aba)? Some ao fechar a aba, como tela de início de jogo. */
export function warningAlreadySeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1'
  } catch {
    return false
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, '1')
  } catch {
    /* sem storage: mostra de novo na próxima vez, sem problema */
  }
}

// linhas do aviso, em ordem de aparição
const LINES = [
  { cls: 'gate__lead', text: 'A todos aqueles que não suportam ver vermelho:' },
  {
    cls: 'gate__text',
    text: 'Este lugar contém cores intensas, telas que tremem, luzes que piscam e uma presença que observa você do fundo da tela.',
  },
  {
    cls: 'gate__text',
    text: 'Se seus olhos são sensíveis, desligue o SENSITIVE CONTENT no interruptor do canto. O vermelho vai embora e os clarões ficam mais fracos. Você pode trocar a qualquer momento.',
  },
  { cls: 'gate__whisper', text: 'A presença… continua lá.' },
]

const LINE_STEP = 650 // ms entre cada linha
const FIRST_LINE = 900
const CHOICES_AT = FIRST_LINE + LINES.length * LINE_STEP + 200

export default function WarningGate({ onEnter }: { onEnter: () => void }) {
  const [leaving, setLeaving] = useState(false)
  const [preferred] = useState<Theme>(getSavedTheme)
  const firstBtn = useRef<HTMLButtonElement>(null)
  const enterRef = useRef(onEnter)
  enterRef.current = onEnter

  const choose = (theme: Theme) => {
    if (leaving) return
    applyTheme(theme)
    markSeen()
    setLeaving(true)
    window.setTimeout(() => enterRef.current(), 900)
  }

  // foca a opção já escolhida antes, quando os botões aparecem (Enter confirma)
  useEffect(() => {
    const t = window.setTimeout(() => firstBtn.current?.focus({ preventScroll: true }), CHOICES_AT + 400)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.clearTimeout(t)
      document.body.style.overflow = prev
    }
  }, [])

  const options: { theme: Theme; title: string; sub: string }[] = [
    { theme: 'red', title: 'Entrar', sub: 'sensitive content: on' },
    { theme: 'dark', title: 'Entrar no escuro', sub: 'sensitive content: off' },
  ]
  // a opção preferida vem primeiro
  if (preferred === 'dark') options.reverse()

  return (
    <div className={`gate${leaving ? ' is-leaving' : ''}`} role="dialog" aria-modal="true" aria-labelledby="gate-title">
      <div className="gate__inner">
        <p className="gate__tag">
          <span className="gate__sign" aria-hidden>
            !
          </span>
          aviso de conteúdo
        </p>

        <h1 id="gate-title" className="gate__title">
          Aviso
        </h1>

        <div className="gate__lines">
          {LINES.map((l, i) => (
            <p key={i} className={`gate__line ${l.cls}`} style={{ animationDelay: `${FIRST_LINE + i * LINE_STEP}ms` }}>
              {l.text}
            </p>
          ))}
        </div>

        <div className="gate__choices" style={{ animationDelay: `${CHOICES_AT}ms` }}>
          {options.map((o, i) => (
            <button
              key={o.theme}
              ref={i === 0 ? firstBtn : undefined}
              type="button"
              className={`gate__btn gate__btn--${o.theme}`}
              onClick={() => choose(o.theme)}
            >
              <span className="gate__btn-title">[ {o.title} ]</span>
              <span className="gate__btn-sub">{o.sub}</span>
            </button>
          ))}
        </div>

        <p className="gate__foot" style={{ animationDelay: `${CHOICES_AT + 300}ms` }}>
          a escolha é sua. ela sempre foi.
        </p>
      </div>
    </div>
  )
}
