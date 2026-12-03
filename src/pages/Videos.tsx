import { useState } from 'react'
import DevPopup from '../components/DevPopup'

const TAPES = ['TAPE 01', 'TAPE 02', 'TAPE 03', 'TAPE 04', 'TAPE 05', 'TAPE 06']

export default function Videos() {
  // o pop-up abre sempre que a página é aberta
  const [open, setOpen] = useState(true)

  return (
    <section className="page page--wide">
      <p className="t-label page-head__kicker">/ archive</p>
      <h1 className="t-poster page-head__title">Videos</h1>
      <p className="page-head__lead">
        Fitas ainda não reveladas.{' '}
        <button type="button" onClick={() => setOpen(true)} style={{ textDecoration: 'underline' }}>
          Ver status
        </button>
      </p>

      <div className="tapes" aria-hidden>
        {TAPES.map((t) => (
          <div key={t} className="tape">
            <span>{t}</span>
          </div>
        ))}
      </div>

      <DevPopup open={open} onClose={() => setOpen(false)} section="videos" />
    </section>
  )
}
