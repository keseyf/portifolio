import { useEffect, useRef, useState } from 'react'

// Resolução "virtual" em que o site é renderizado antes de ser encolhido
const VW = 1440
const VH = 900

interface Props {
  title: string
  url?: string
  image?: string
}

const prettyUrl = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

/**
 * Visualizer: mostra o site do projeto em miniatura dentro de uma "janela".
 * - Com `image`: usa a imagem.
 * - Sem `image`: carrega o site num iframe (só quando o card entra na tela).
 * Fica em P&B tingido de vermelho; no hover volta às cores reais.
 */
export default function ProjectPreview({ title, url, image }: Props) {
  const screenRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.4)
  const [visible, setVisible] = useState(false)

  // escala o iframe para caber na largura do card
  useEffect(() => {
    const el = screenRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / VW))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // só carrega o iframe quando estiver perto da tela
  useEffect(() => {
    const el = screenRef.current
    if (!el || image) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { rootMargin: '300px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [image])

  const Wrapper = url ? 'a' : 'div'
  const wrapperProps = url ? { href: url, target: '_blank', rel: 'noreferrer noopener' } : {}

  return (
    <Wrapper className="viewer" aria-label={`Abrir ${title}`} {...wrapperProps}>
      <div className="viewer__bar">
        <span className="viewer__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="viewer__url">{url ? prettyUrl(url) : 'offline'}</span>
        <span className="viewer__rec">REC</span>
      </div>

      <div ref={screenRef} className="viewer__screen">
        {/* fica por trás: aparece enquanto carrega ou se o site bloquear iframe */}
        <div className="viewer__wait">
          <b>{title}</b>
          <span>sintonizando sinal…</span>
        </div>
        {image ? (
          <img src={image} alt={`Preview de ${title}`} loading="lazy" />
        ) : (
          url &&
          visible && (
            <iframe
              src={url}
              title={`Preview de ${title}`}
              loading="lazy"
              tabIndex={-1}
              aria-hidden
              sandbox="allow-scripts allow-same-origin"
              style={{ width: VW, height: VH, transform: `scale(${scale})` }}
            />
          )
        )}
        <div className="viewer__tint" />
        <div className="viewer__scan" />
      </div>
    </Wrapper>
  )
}
