import { useState } from 'react'
import { useDarkMode } from './hooks/useDarkMode'
import { useCursor }   from './hooks/useCursor'
import BootScreen from './components/BootScreen'
import Desktop    from './components/Desktop'
import Navbar     from './components/Navbar'
import Hero       from './components/Hero'
import Terminal   from './components/Terminal'
import { Marquee, About, Experience, Skills, Projects, Contact, Footer } from './components/Sections'

// 3 stages: 'boot' → 'desktop' → 'portfolio'
export default function App() {
  // Set VITE_DESKTOP_MODE=true in .env to enable the desktop experience
  // The desktop is a mouse-driven experience, so small/touch screens skip straight to the portfolio
  const smallScreen = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px), (pointer: coarse)').matches
  const desktopMode = import.meta.env.VITE_DESKTOP_MODE === 'true' && !smallScreen
  const [stage, setStage]           = useState(desktopMode ? 'boot' : 'portfolio')
  const [portfolioVisible, setVisible] = useState(!desktopMode)
  const [dark, setDark]             = useDarkMode()
  const [termOpen, setTermOpen]     = useState(false)
  const { dotRef, ringRef }         = useCursor()

  function handleBootDone() {
    setStage('desktop')
  }

  function handleEnter() {
    // Desktop triggers its own exit animation, then we switch
    setTimeout(() => {
      setStage('portfolio')
      requestAnimationFrame(() =>
        requestAnimationFrame(() => setVisible(true))
      )
    }, 620)
  }

  if (stage === 'boot') {
    return <BootScreen onDone={handleBootDone}/>
  }

  if (stage === 'desktop') {
    return <Desktop onEnter={handleEnter}/>
  }

  return (
    <div
      className="noise relative min-h-screen"
      style={{
        background: 'var(--cream)',
        color: 'var(--ink)',
        opacity: portfolioVisible ? 1 : 0,
        transform: portfolioVisible ? 'none' : 'scale(.98)',
        transition: 'opacity .7s ease, transform .7s ease',
      }}
    >
      <div ref={dotRef}  className="cursor-dot"/>
      <div ref={ringRef} className="cursor-ring"/>

      <Navbar dark={dark} setDark={setDark} onOpenTerminal={() => setTermOpen(true)}/>

      <main>
        <Hero/>
        <Marquee/>
        <About/>
        <Experience/>
        <Skills/>
        <Projects/>
        <Contact/>
      </main>

      <Footer/>
      <Terminal open={termOpen} onClose={() => setTermOpen(false)}/>
    </div>
  )
}
