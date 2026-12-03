import { BRAND, COORDS } from '../data/brand'
import { useTypewriter } from '../hooks/useTypewriter'

const LINE = `${COORDS} // ${BRAND}`

export default function Footer() {
  const text = useTypewriter(LINE, { speed: 75, delay: 700 })

  return (
    <footer className="site-footer">
      <p style={{ margin: 0 }}>
        {text}
        <span className="caret" />
      </p>
    </footer>
  )
}
