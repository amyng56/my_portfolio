import { useEffect, useState } from 'react'

const STAGES = [
  { progress: 0,   delay: 0    }, // black
  { progress: 15,  delay: 200  }, // flicker on
  { progress: 40,  delay: 600  }, // loading
  { progress: 70,  delay: 1000 }, // almost
  { progress: 100, delay: 1500 }, // done
]

export default function BootScreen({ onDone }) {
  const [stage, setStage]         = useState(0)   // 0=black 1=logo 2=done 3=fadeout
  const [progress, setProgress]   = useState(0)
  const [flicker, setFlicker]     = useState(false)
  const [fadeOut, setFadeOut]     = useState(false)

  useEffect(() => {
    // Stage 0 → 1: screen flicker on after 300ms
    const t0 = setTimeout(() => {
      setFlicker(true)
      setTimeout(() => {
        setFlicker(false)
        setStage(1)
      }, 120)
    }, 300)

    // Animate progress bar
    STAGES.forEach(({ progress: p, delay: d }) => {
      setTimeout(() => setProgress(p), d)
    })

    // Stage 2: progress done → brief pause → fade to desktop
    const t2 = setTimeout(() => {
      setStage(2)
      setTimeout(() => {
        setFadeOut(true)
        setTimeout(onDone, 500)
      }, 350)
    }, 1750)

    return () => { clearTimeout(t0); clearTimeout(t2) }
  }, [])

  return (
    <div
      className="fixed inset-0 flex flex-col items-center justify-center"
      style={{
        background: '#000',
        zIndex: 99999,
        opacity: fadeOut ? 0 : 1,
        transition: fadeOut ? 'opacity .5s ease' : 'none',
      }}
    >
      {/* Screen flicker overlay */}
      {flicker && (
        <div className="absolute inset-0 pointer-events-none" style={{ background:'rgba(255,255,255,.08)', zIndex:2, animation:'flk .12s steps(1) forwards' }}/>
      )}

      <style>{`
        @keyframes flk {
          0%   { opacity:1 }
          33%  { opacity:0 }
          66%  { opacity:1 }
          100% { opacity:0 }
        }
        @keyframes logoFadeIn {
          from { opacity:0; transform:scale(.92) }
          to   { opacity:1; transform:none }
        }
        @keyframes barGlow {
          0%,100% { box-shadow: 0 0 6px rgba(255,255,255,.3) }
          50%     { box-shadow: 0 0 14px rgba(255,255,255,.6) }
        }
        @keyframes progressFill {
          from { width: var(--from) }
          to   { width: var(--to) }
        }
      `}</style>

      {/* Logo + progress — only shown after flicker */}
      {stage >= 1 && (
        <div
          className="flex flex-col items-center gap-10"
          style={{ animation:'logoFadeIn .35s ease both' }}
        >
          {/* Apple-style logo — clean SVG  */}
          <svg width="56" height="68" viewBox="0 0 56 68" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M42.8 35.9c-.1-7.3 6-10.9 6.3-11.1-3.4-5-8.8-5.7-10.7-5.8-4.6-.5-8.9 2.7-11.2 2.7-2.3 0-5.9-2.6-9.7-2.5-5 .1-9.6 2.9-12.2 7.4-5.2 9-1.3 22.4 3.7 29.7 2.5 3.6 5.4 7.6 9.3 7.4 3.7-.1 5.1-2.4 9.6-2.4 4.5 0 5.7 2.4 9.6 2.3 4-.1 6.6-3.6 9-7.2 2.9-4.1 4-8.1 4.1-8.3-.1 0-7.7-3-7.8-12.2z" fill="white"/>
            <path d="M35.7 12.7c2-2.5 3.4-5.9 3-9.4-2.9.1-6.5 1.9-8.6 4.4-1.9 2.2-3.5 5.7-3.1 9.1 3.2.2 6.5-1.6 8.7-4.1z" fill="white"/>
          </svg>

          {/* Progress bar */}
          <div style={{ width: 180, position:'relative' }}>
            {/* Track */}
            <div style={{ width:'100%', height:4, background:'rgba(255,255,255,.15)', borderRadius:2, overflow:'hidden' }}>
              {/* Fill */}
              <div
                style={{
                  height:'100%',
                  width: `${progress}%`,
                  background:'rgba(255,255,255,.85)',
                  borderRadius:2,
                  transition:'width .35s cubic-bezier(.4,0,.2,1)',
                  animation: stage >= 2 ? 'barGlow .4s ease' : 'none',
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
