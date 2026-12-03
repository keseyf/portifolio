import { Link, NavLink } from 'react-router-dom'
import { BRAND } from '../data/brand'

const cls = ({ isActive }: { isActive: boolean }) => `nav-link${isActive ? ' active' : ''}`

export default function Header() {
  return (
    <header className="site-header">
      <Link to="/" className="site-header__mark">
        {BRAND}
      </Link>
      <nav>
        <NavLink to="/projects" className={cls}>
          Projects
        </NavLink>
        <NavLink to="/videos" className={cls}>
          Videos
        </NavLink>
        <NavLink to="/about" className={cls}>
          About
        </NavLink>
      </nav>
    </header>
  )
}
