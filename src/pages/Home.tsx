import { useCallback, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import PosterTitle from '../components/PosterTitle'
import { BRAND } from '../data/brand'

// entra antes do título
const before = (ms: number, cls = '') => ({
  className: `${cls} fx-delay`.trim(),
  style: { animationDelay: `${ms}ms` },
})

// só entra depois do impacto do título
const after = (ms: number, cls = '') => ({
  className: `${cls} after-impact`.trim(),
  style: { ['--d' as string]: `${ms}ms` },
})

export default function Home() {
  const [impact, setImpact] = useState(false)

  const onImpact = useCallback(() => {
    setImpact(true)
    // avisa o fundo (a silhueta dá um tranco)
    window.dispatchEvent(new Event('psy:impact'))
  }, [])

  return (
    <section className={`poster${impact ? ' is-impact' : ''}`}>
      {impact && createPortal(<div className="impact-flash" aria-hidden />, document.body)}

      <p {...before(100, 'poster__tagline')}>
        “Every project has a body count
        <br />
        of bugs nobody will ever find.”
        <small>— the developer</small>
      </p>

      <div {...before(300, 'poster__billing t-credit')}>
        <span>Developer</span>
        <span>and</span>
        <span>Designer</span>
      </div>

      <PosterTitle text={BRAND} onImpact={onImpact} />

      <p {...after(250, 't-credit poster__credit')}>Written, designed and developed by Felipe</p>

      <nav {...after(450, 'poster__nav')}>
        <Link to="/projects" className="nav-link">
          Projects
        </Link>
        <Link to="/videos" className="nav-link">
          Videos
        </Link>
        <Link to="/about" className="nav-link">
          About
        </Link>
      </nav>

      <div {...after(650, 'rating')}>
        <div className="rating__mark">
          <i>Rated</i>
          <b>Ψ</b>
        </div>
        <div className="rating__text">
          For late nights, disturbing deadlines
          <br />
          and some strong javascript
        </div>
      </div>

      <span {...after(800, 'poster__studio')}>PSY</span>
    </section>
  )
}
