import { Outlet, useLocation } from 'react-router-dom'
import Footer from './Footer'
import Header from './Header'

export default function Layout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <div className="shell">
      {!isHome && <Header />}
      <main key={pathname}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
