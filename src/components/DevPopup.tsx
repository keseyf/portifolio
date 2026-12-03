import { useEffect } from 'react'

interface Props {
  open: boolean
  onClose: () => void
  section: string
}

/** Pop-up "em desenvolvimento" (usado na página de vídeos). */
export default function DevPopup({ open, onClose, section }: Props) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="modal" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${section} em desenvolvimento`}
        className="modal__card"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" onClick={onClose} aria-label="Fechar" className="modal__close">
          <svg width="16" height="16" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M1 1l12 12M13 1L1 13" />
          </svg>
        </button>

        <p className="t-label">/ {section}</p>
        <h2 className="t-poster modal__title">Em desenvolvimento</h2>
        <p className="modal__text">
          Essa sala ainda está trancada. Volte mais tarde<span className="caret" />
        </p>

        <div className="modal__bar" />

        <p className="t-label modal__hint">esc ou clique fora para fechar</p>
      </div>
    </div>
  )
}
