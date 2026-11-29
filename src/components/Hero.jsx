import { useEffect, useRef, useState } from 'react'
import { profile } from '../constants'

const ROLES = profile.roles

export default function Hero() {
  const canvasRef = useRef(null)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)
  const [roleIdx, setRoleIdx] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  // Typewriter
  useEffect(() => {
    const role = ROLES[roleIdx]
    let t
    if (typing) {
      if (displayed.length < role.length) t = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 70)
      else t = setTimeout(() => setTyping(false), 1800)
    } else {
      if (displayed.length > 0) t = setTimeout(() => setDisplayed(d => d.slice(0, -1)), 40)
      else { setRoleIdx(i => (i + 1) % ROLES.length); setTyping(true) }
    }
    return () => clearTimeout(t)
  }, [displayed, typing, roleIdx])

  // Canvas particle mesh
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let W, H, pts, raf
    const C = [[92,122,90],[122,140,78],[180,160,120]]
    let pmx = 0, pmy = 0

    const onMove = e => { pmx = (e.clientX/innerWidth-.5)*14; pmy = (e.clientY/innerHeight-.5)*14 }
    document.addEventListener('mousemove', onMove)

    function resize() {
      W = canvas.width = canvas.offsetWidth
      H = canvas.height = canvas.offsetHeight
      pts = Array.from({ length: Math.floor(W*H/8000) }, () => ({
        x: Math.random()*W, y: Math.random()*H,
        vx: (Math.random()-.5)*.3, vy: (Math.random()-.5)*.3,
        r: Math.random()*2+.4,
        c: C[Math.floor(Math.random()*C.length)],
        a: Math.random()*.5+.15,
      }))
    }

    function draw() {
      ctx.clearRect(0,0,W,H)
      pts.forEach(p => {
        p.x += p.vx+pmx*.003; p.y += p.vy+pmy*.003
        if(p.x<0)p.x=W; if(p.x>W)p.x=0; if(p.y<0)p.y=H; if(p.y>H)p.y=0
      })
      for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++){
        const a=pts[i],b=pts[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.sqrt(dx*dx+dy*dy)
        if(d<120){ ctx.strokeStyle=`rgba(${a.c[0]},${a.c[1]},${a.c[2]},${(1-d/120)*.11})`; ctx.lineWidth=.5; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke() }
      }
      pts.forEach(p => { ctx.fillStyle=`rgba(${p.c[0]},${p.c[1]},${p.c[2]},${p.a})`; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill() })
      raf = requestAnimationFrame(draw)
    }

    window.addEventListener('resize', resize)
    resize(); draw()
    return () => { window.removeEventListener('resize', resize); document.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf) }
  }, [])

  // Parallax
  useEffect(() => {
    const onScroll = () => { if (canvasRef.current) canvasRef.current.style.transform = `translateY(${scrollY*.3}px)` }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-end overflow-hidden" style={{ padding: '0 clamp(1.5rem,5vw,3.5rem) 5rem' }}>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }}/>
      <div className="absolute inset-0" style={{ zIndex:1, background:'radial-gradient(ellipse 90% 70% at 50% 50%,transparent 30%,var(--vignette-mid) 75%,var(--vignette-end) 100%)' }}/>
      <div className="absolute bottom-0 left-0 right-0 h-80" style={{ zIndex:2, background:'linear-gradient(to top,var(--cream) 0%,transparent 100%)' }}/>
      <div className="absolute top-0 left-0 right-0 h-40" style={{ zIndex:2, background:'linear-gradient(to bottom,var(--cream) 0%,transparent 100%)' }}/>

      {/* Scroll indicator */}
      <div className="hidden md:flex absolute right-14 top-1/2 font-mono text-xs tracking-widest uppercase items-center gap-3" style={{ zIndex:3, color:'var(--ink3)', transform:'translateY(-50%) rotate(90deg)', transformOrigin:'center' }}>
        Scroll
        <span className="inline-block h-px animate-scrollLine" style={{ width:50, background:'var(--sage)' }}/>
      </div>

      <div className="relative max-w-screen-xl" style={{ zIndex:3 }}>
        <p className={`font-mono text-xs tracking-widest uppercase flex items-center gap-4 mb-7 transition-all duration-700 ${mounted?'opacity-100 translate-y-0':'opacity-0 translate-y-7'}`} style={{ color:'var(--sage)' }}>
          <span className="block w-10 h-px" style={{ background:'var(--sage)' }}/>
          {profile.title} · {profile.location}
        </p>

        <h1 className={`font-serif font-bold transition-all duration-700 delay-200 ${mounted?'opacity-100 translate-y-0':'opacity-0 translate-y-7'}`}
          style={{ fontSize:'clamp(4.5rem,13vw,12rem)', lineHeight:'.88', letterSpacing:'-.03em', color:'var(--ink)', marginBottom:'3rem' }}>
          {profile.firstName}
          <em className="block" style={{ color:'var(--sage)', fontStyle:'italic' }}>{profile.lastName}.</em>
        </h1>

        {/* Typewriter */}
        <div className={`flex items-center gap-1 mb-8 h-6 transition-all duration-700 delay-300 ${mounted?'opacity-100':'opacity-0'}`}>
          <span className="font-mono text-sm" style={{ color:'var(--ink3)', letterSpacing:'.06em' }}>{displayed}</span>
          <span className="inline-block w-0.5 h-4 animate-blink" style={{ background:'var(--sage)' }}/>
        </div>

        <div className={`flex flex-col md:flex-row items-start md:items-end justify-between gap-8 md:gap-12 transition-all duration-700 delay-500 ${mounted?'opacity-100 translate-y-0':'opacity-0 translate-y-7'}`}>
          <p className="text-lg leading-relaxed max-w-md" style={{ color:'var(--ink2)', borderLeft:'2px solid var(--sage)', paddingLeft:'1.25rem' }}>
            {profile.heroTagline}
          </p>
          <div className="flex flex-col items-start md:items-end gap-4">
            <button onClick={() => scrollTo('projects')} className="btn-clip font-mono text-xs font-bold tracking-widest uppercase px-9 py-4 transition-colors duration-200" style={{ background:'var(--sage)', color:'var(--cream)', border:'none', cursor:'none' }}
              onMouseEnter={e=>e.currentTarget.style.background='var(--sage3)'}
              onMouseLeave={e=>e.currentTarget.style.background='var(--sage)'}>
              View my work
            </button>
            <button onClick={() => scrollTo('contact')} className="font-mono text-xs font-semibold tracking-widest uppercase flex items-center gap-2 transition-colors duration-200" style={{ background:'none', border:'none', cursor:'none', color:'var(--ink3)' }}
              onMouseEnter={e=>e.currentTarget.style.color='var(--sage)'}
              onMouseLeave={e=>e.currentTarget.style.color='var(--ink3)'}>
              Get in touch →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
