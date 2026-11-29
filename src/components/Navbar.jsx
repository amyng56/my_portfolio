import { useState, useEffect, useRef } from 'react'
import { navLinks, profile } from '../constants'

export default function Navbar({ dark, setDark, onOpenTerminal }) {
  const [scrolled, setScrolled]   = useState(false)
  const [mobile, setMobile]       = useState(false)
  const [hintText, setHintText]   = useState('🤫 keep clicking…')
  const [hintVisible, setHintVisible] = useState(false)
  const logoRef   = useRef(null)
  const clicksRef = useRef(0)
  const timerRef  = useRef(null)
  const hintedRef = useRef(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Glitch + pulse hints
  useEffect(() => {
    const logo = logoRef.current
    if (!logo) return

    function triggerPulse() {
      if (hintedRef.current) return
      logo.classList.remove('pulsing'); void logo.offsetWidth
      logo.classList.add('pulsing')
      setTimeout(() => logo.classList.remove('pulsing'), 2600)
    }
    function triggerGlitch() {
      if (hintedRef.current) return
      logo.classList.remove('glitching'); void logo.offsetWidth
      logo.classList.add('glitching')
      setTimeout(() => logo.classList.remove('glitching'), 700)
    }

    const t = setTimeout(() => {
      triggerGlitch()
      setTimeout(triggerPulse, 600)
      setTimeout(triggerGlitch, 1400)  // double-glitch on load
      const gi = setInterval(triggerGlitch, 2500)
      const pi = setInterval(triggerPulse,  3500)
      logo._cleanup = () => { clearInterval(gi); clearInterval(pi) }
    }, 1000)

    return () => { clearTimeout(t); logo._cleanup?.() }
  }, [])

  function handleLogoClick(e) {
    e.preventDefault()
    clicksRef.current++
    clearTimeout(timerRef.current)

    if (clicksRef.current === 1) { setHintText('🤫 keep clicking…'); setHintVisible(true) }
    else if (clicksRef.current === 2) setHintText('👀 one more…')
    else if (clicksRef.current >= 3) {
      setHintVisible(false)
      clicksRef.current = 0
      hintedRef.current = true
      logoRef.current?.classList.remove('pulsing', 'glitching')
      onOpenTerminal()
      return
    }
    timerRef.current = setTimeout(() => { clicksRef.current = 0; setHintVisible(false) }, 1800)
  }

  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobile(false)
  }

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-14 transition-all duration-300 ${
        scrolled ? 'py-5 border-b' : 'py-6'
      }`} style={{ background: scrolled ? 'var(--nav-bg)' : 'transparent', borderColor: 'var(--border)', backdropFilter: scrolled ? 'blur(18px)' : 'none' }}>

        {/* LOGO */}
        <a
          href="#"
          ref={logoRef}
          data-text="Amy Ng"
          className="logo-glitch font-serif text-2xl font-bold italic"
          style={{ color: 'var(--ink)' }}
          onClick={handleLogoClick}
        >
          Amy <span style={{ color: 'var(--sage)', fontStyle: 'normal' }}>Ng</span>
          <span className="logo-tooltip">psst… try clicking me 🤫</span>
        </a>

        {/* DESKTOP LINKS */}
        <ul className="hidden md:flex gap-10 list-none">
          {navLinks.map(l => (
            <li key={l.id}>
              <button
                onClick={() => scrollTo(l.id)}
                className="font-mono text-xs font-semibold tracking-widest uppercase transition-colors duration-200"
                style={{ color: 'var(--ink3)', background: 'none', border: 'none', cursor: 'none' }}
                onMouseEnter={e => e.target.style.color = 'var(--sage)'}
                onMouseLeave={e => e.target.style.color = 'var(--ink3)'}
              >{l.label}</button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {/* Open to work badge */}
          {profile.openToWork && <div className="hidden md:flex items-center gap-2 px-3 py-1.5 font-mono text-xs tracking-wider" style={{ background: 'var(--sage-light)', border: '1px solid rgba(92,122,90,.25)', color: 'var(--sage2)' }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--sage)' }}/>
            Open to work
          </div>}

          {/* DARK MODE TOGGLE */}
          <button
            onClick={() => setDark(!dark)}
            aria-label="Toggle dark mode"
            className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
            style={{ border: '1.5px solid var(--border)', background: 'transparent', cursor: 'none' }}
          >
            {dark ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--ink3)" strokeWidth="1.8" strokeLinecap="round">
                <circle cx="12" cy="12" r="5"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--ink3)" strokeWidth="1.8" strokeLinecap="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            )}
          </button>

          {/* HAMBURGER */}
          <button onClick={() => setMobile(!mobile)} aria-label="Open menu" className="md:hidden flex flex-col gap-1.5" style={{ background: 'none', border: 'none', cursor: 'none' }}>
            <span className={`block w-5 h-px transition-all duration-300 ${mobile ? 'rotate-45 translate-y-2' : ''}`} style={{ background: 'var(--ink)' }}/>
            <span className={`block w-5 h-px transition-all duration-300 ${mobile ? 'opacity-0' : ''}`} style={{ background: 'var(--ink)' }}/>
            <span className={`block w-5 h-px transition-all duration-300 ${mobile ? '-rotate-45 -translate-y-2' : ''}`} style={{ background: 'var(--ink)' }}/>
          </button>
        </div>
      </nav>

      {/* MOBILE OVERLAY */}
      <div className={`fixed inset-0 z-40 flex flex-col items-center justify-content-center gap-10 transition-opacity duration-300 ${mobile ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        style={{ background: 'var(--nav-bg-solid)', backdropFilter: 'blur(20px)', justifyContent: 'center' }}>
        <button onClick={() => setMobile(false)} aria-label="Close menu" className="absolute top-6 right-8 text-2xl" style={{ background: 'none', border: 'none', cursor: 'none', color: 'var(--ink)' }}>✕</button>
        {navLinks.map(l => (
          <button key={l.id} onClick={() => scrollTo(l.id)}
            className="font-serif text-5xl italic transition-colors duration-200"
            style={{ background: 'none', border: 'none', cursor: 'none', color: 'var(--ink)' }}
            onMouseEnter={e => e.target.style.color = 'var(--sage)'}
            onMouseLeave={e => e.target.style.color = 'var(--ink)'}
          >{l.label}</button>
        ))}
      </div>

      {/* LOGO HINT BUBBLE */}
      <div className={`logo-hint ${hintVisible ? 'show' : ''}`}>{hintText}</div>
    </>
  )
}
