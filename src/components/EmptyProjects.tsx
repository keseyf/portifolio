/** Card exibido quando não há projetos catalogados. */
export default function EmptyProjects() {
  return (
    <div className="void" role="status">
      <span className="void__corner void__corner--tl" aria-hidden />
      <span className="void__corner void__corner--tr" aria-hidden />
      <span className="void__corner void__corner--bl" aria-hidden />
      <span className="void__corner void__corner--br" aria-hidden />

      <div className="void__eye" aria-hidden>
        <svg viewBox="0 0 240 120">
          {/* olho aberto por baixo da pálpebra: só aparece na fresta */}
          <defs>
            <clipPath id="void-slit">
              <path d="M20 62 Q120 112 220 62 Q120 90 20 62 Z" />
            </clipPath>
          </defs>
          <g className="void__iris" clipPath="url(#void-slit)">
            <rect x="0" y="40" width="240" height="60" fill="#f01a0a" />
            <ellipse cx="120" cy="72" rx="9" ry="22" fill="#050000" />
          </g>
          {/* pálpebra fechada */}
          <path className="void__lid" d="M20 62 Q120 112 220 62" />
          {/* cílios */}
          <g className="void__lashes">
            <path d="M44 74 L36 88" />
            <path d="M68 85 L62 100" />
            <path d="M96 93 L92 109" />
            <path d="M124 95 L124 112" />
            <path d="M152 93 L156 109" />
            <path d="M180 85 L186 100" />
            <path d="M204 74 L212 88" />
          </g>
        </svg>
      </div>

      <p className="t-label void__tag">/ arquivo vazio</p>
      <h2 className="t-poster void__title">Nada a ver</h2>
      <p className="void__text">
        A presença que habita este lugar fecha teus olhos. Não há nada para ser visto aqui.
      </p>
      <p className="void__whisper">
        volte mais tarde<span className="caret" />
      </p>
    </div>
  )
}
