import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Backdrop from './components/Backdrop'
import Cursor from './components/Cursor'
import Layout from './components/Layout'
import ThemeToggle from './components/ThemeToggle'
import WarningGate, { warningAlreadySeen } from './components/WarningGate'
import About from './pages/About'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Videos from './pages/Videos'

export default function App() {
  // aviso de conteúdo aparece uma vez por visita, antes do site montar
  const [entered, setEntered] = useState(warningAlreadySeen)

  return (
    <>
      <Backdrop />
      <Cursor />
      {entered ? (
        <>
          <ThemeToggle />
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="videos" element={<Videos />} />
              <Route path="projects" element={<Projects />} />
              <Route path="about" element={<About />} />
              <Route path="*" element={<Home />} />
            </Route>
          </Routes>
        </>
      ) : (
        <WarningGate onEnter={() => setEntered(true)} />
      )}
    </>
  )
}
