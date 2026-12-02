import { useEffect, useRef, useState } from 'react'
import { profile, experiences, skillGroups, skillList, projects, stats, terminalCommands } from '../constants'

const ICONS = [
  { id: 'about',    emoji: '👤', label: 'About Me',    color: 'linear-gradient(145deg,#5c9e7a,#3a7a56)' },
  { id: 'exp',      emoji: '💼', label: 'Experience',  color: 'linear-gradient(145deg,#6a8e5c,#4a6840)' },
  { id: 'skills',   emoji: '⚙️',  label: 'Skills',     color: 'linear-gradient(145deg,#7a9a6a,#5a7a4a)' },
  { id: 'projects', emoji: '🗂️', label: 'Projects',   color: 'linear-gradient(145deg,#4a7a6a,#2a5a4a)' },
  { id: 'contact',  emoji: '✉️',  label: 'Contact',    color: 'linear-gradient(145deg,#6a7a5a,#4a5a3a)' },
  { id: 'resume',   emoji: '📄',  label: 'Resume', color: 'linear-gradient(145deg,#7a8a6a,#5a6a4a)' },
]

const DOCK = [
  ...ICONS,
  { id: 'terminal', emoji: '⌨️', label: 'Terminal',   color: 'linear-gradient(145deg,#1a2e1a,#0a1e0a)' },
]

export default function Desktop({ onEnter }) {
  const [time, setTime]           = useState('')
  const [date, setDate]           = useState('')
  const [openWins, setOpenWins]   = useState({})
  const [winOrder, setWinOrder]   = useState([])
  const [iconPos, setIconPos]     = useState(() =>
    Object.fromEntries(ICONS.map((ic, i) => [ic.id, { x: 24, y: 52 + i * 100 }]))
  )
  const [selected, setSelected]   = useState(null)
  const [exiting, setExiting]     = useState(false)
  const desktopRef = useRef(null)
  const zRef = useRef(200)

  // Clock
  useEffect(() => {
    const tick = () => {
      const now = new Date()
      setTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }))
      setDate(now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }))
    }
    tick(); const iv = setInterval(tick, 1000)
    return () => clearInterval(iv)
  }, [])

  function openWindow(id) {
    zRef.current++
    if (openWins[id]) {
      setWinOrder(o => [...o.filter(x => x !== id), id])
      return
    }
    const rect = desktopRef.current?.getBoundingClientRect() || { width: 1200, height: 800 }
    const cfg  = WIN_CONTENT[id]
    const ox   = (Math.random() - 0.5) * 100
    const oy   = (Math.random() - 0.5) * 60
    setOpenWins(w => ({
      ...w,
      [id]: {
        x: Math.max(20, Math.min(rect.width - cfg.w - 20,  (rect.width  - cfg.w) / 2 + ox)),
        y: Math.max(36, Math.min(rect.height - cfg.h - 80, (rect.height - cfg.h) / 2 + oy)),
        w: cfg.w, h: cfg.h, minimized: false, maximized: false,
        z: ++zRef.current,
      }
    }))
    setWinOrder(o => [...o.filter(x => x !== id), id])
  }

  function closeWindow(id) {
    setOpenWins(w => { const n = { ...w }; delete n[id]; return n })
    setWinOrder(o => o.filter(x => x !== id))
  }

  function focusWindow(id) {
    setOpenWins(w => ({ ...w, [id]: { ...w[id], z: ++zRef.current } }))
    setWinOrder(o => [...o.filter(x => x !== id), id])
  }

  function toggleMaximize(id) {
    setOpenWins(w => ({
      ...w,
      [id]: {
        ...w[id],
        maximized: !w[id].maximized,
        x: w[id].maximized ? w[id]._px || 100 : 0,
        y: w[id].maximized ? w[id]._py || 36 : 28,
        w: w[id].maximized ? w[id]._pw || WIN_CONTENT[id].w : (desktopRef.current?.offsetWidth  || 1200),
        h: w[id].maximized ? w[id]._ph || WIN_CONTENT[id].h : (desktopRef.current?.offsetHeight || 700) - 28 - 64,
        _px: w[id].maximized ? undefined : w[id].x,
        _py: w[id].maximized ? undefined : w[id].y,
        _pw: w[id].maximized ? undefined : w[id].w,
        _ph: w[id].maximized ? undefined : w[id].h,
      }
    }))
  }

  function handleEnter() {
    setExiting(true)
    setTimeout(onEnter, 600)
  }

  return (
    <div
      ref={desktopRef}
      className="fixed inset-0 overflow-hidden select-none"
      style={{
        background: 'linear-gradient(145deg,#1a2e1a 0%,#2d4a2d 30%,#1e3a2e 60%,#162814 100%)',
        transition: exiting ? 'opacity .6s ease, transform .6s ease' : 'none',
        opacity: exiting ? 0 : 1,
        transform: exiting ? 'scale(1.04)' : 'scale(1)',
        zIndex: 9000,
      }}
      onClick={e => { if (e.target === desktopRef.current) setSelected(null) }}
    >
      {/* Noise */}
      <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.72' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E")`, zIndex: 1 }}/>

      {/* Bokeh blobs */}
      <div className="pointer-events-none absolute" style={{ width:500,height:500,borderRadius:'50%',filter:'blur(80px)',opacity:.3,background:'radial-gradient(#2a5a2a,transparent)',top:-100,left:-100 }}/>
      <div className="pointer-events-none absolute" style={{ width:600,height:600,borderRadius:'50%',filter:'blur(80px)',opacity:.3,background:'radial-gradient(#1a4a3a,transparent)',bottom:-150,right:-100 }}/>

      {/* Wallpaper clock */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center" style={{ zIndex:2 }}>
        <div style={{ fontFamily:"'DM Mono',monospace",fontSize:'5rem',fontWeight:300,color:'rgba(255,255,255,.12)',letterSpacing:'.05em',lineHeight:1 }}>{time}</div>
        <div style={{ fontFamily:"'Syne',sans-serif",fontSize:'.875rem',fontWeight:500,color:'rgba(255,255,255,.08)',letterSpacing:'.15em',textTransform:'uppercase',marginTop:'.5rem' }}>{date}</div>
      </div>

      {/* MENUBAR */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-4" style={{ height:28,background:'rgba(0,0,0,.45)',backdropFilter:'blur(20px)',zIndex:1000 }}>
        <div className="flex items-center gap-5">
          <span style={{ fontSize:14,opacity:.8 }}>🍎</span>
          <span style={{ fontFamily:"'Syne',sans-serif",fontSize:'.6875rem',fontWeight:700,color:'rgba(255,255,255,.85)' }}>{profile.name}</span>
          <span style={{ fontFamily:"'Syne',sans-serif",fontSize:'.6875rem',color:'rgba(255,255,255,.6)' }}>Portfolio</span>
          <span style={{ fontFamily:"'Syne',sans-serif",fontSize:'.6875rem',color:'rgba(255,255,255,.6)' }}>View</span>
          <span style={{ fontFamily:"'Syne',sans-serif",fontSize:'.6875rem',color:'rgba(255,255,255,.6)' }}>Window</span>
        </div>
        <div className="flex items-center gap-3">
          <span style={{ fontFamily:"'DM Mono',monospace",fontSize:'.6875rem',color:'rgba(255,255,255,.8)' }}>{time}</span>
        </div>
      </div>

      {/* DESKTOP ICONS */}
      {ICONS.map(ic => (
        <DraggableIcon
          key={ic.id}
          ic={ic}
          pos={iconPos[ic.id]}
          selected={selected === ic.id}
          onSelect={() => setSelected(ic.id)}
          onDblClick={() => openWindow(ic.id)}
          onMove={pos => setIconPos(p => ({ ...p, [ic.id]: pos }))}
        />
      ))}

      {/* WINDOWS */}
      {Object.entries(openWins).map(([id, win]) =>
        !win.minimized && (
          <DraggableWindow
            key={id}
            id={id}
            win={win}
            onClose={() => closeWindow(id)}
            onFocus={() => focusWindow(id)}
            onMaximize={() => toggleMaximize(id)}
            onMinimize={() => setOpenWins(w => ({ ...w, [id]: { ...w[id], minimized: true } }))}
            onMove={(x, y) => setOpenWins(w => ({ ...w, [id]: { ...w[id], x, y } }))}
            onResize={(ww, hh) => setOpenWins(w => ({ ...w, [id]: { ...w[id], w: ww, h: hh } }))}
            isTerminal={id === 'terminal'}
          />
        )
      )}

      {/* DOCK */}
      <Dock
        items={DOCK}
        openWins={openWins}
        onOpen={openWindow}
        onEnter={handleEnter}
      />
    </div>
  )
}

// ── DRAGGABLE ICON ──
function DraggableIcon({ ic, pos, selected, onSelect, onDblClick, onMove }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    let ox, oy, dragging = false, moved = false

    const down = e => {
      dragging = true; moved = false
      ox = e.clientX - pos.x; oy = e.clientY - pos.y
      e.preventDefault()
    }
    const move = e => {
      if (!dragging) return
      moved = true
      onMove({ x: Math.max(0, e.clientX - ox), y: Math.max(36, e.clientY - oy) })
    }
    const up = () => { dragging = false }

    el.addEventListener('mousedown', down)
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseup', up)
    return () => {
      el.removeEventListener('mousedown', down)
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseup', up)
    }
  }, [pos])

  return (
    <div
      ref={ref}
      className="absolute flex flex-col items-center gap-1 p-1.5 rounded-lg cursor-pointer"
      style={{ left: pos.x, top: pos.y, width: 80, zIndex: 10, background: selected ? 'rgba(255,255,255,.16)' : 'transparent', transition: 'background .15s' }}
      onClick={e => { e.stopPropagation(); onSelect() }}
      onDoubleClick={onDblClick}
    >
      <div className="flex items-center justify-center rounded-xl relative overflow-hidden flex-shrink-0" style={{ width:56,height:56,background:ic.color,boxShadow:'0 4px 16px rgba(0,0,0,.4),0 1px 3px rgba(0,0,0,.3)',fontSize:28 }}>
        <span style={{ position:'relative',zIndex:1 }}>{ic.emoji}</span>
        <div className="absolute top-0 left-0 right-0 pointer-events-none" style={{ height:'50%',background:'linear-gradient(to bottom,rgba(255,255,255,.22),transparent)',borderRadius:'12px 12px 0 0' }}/>
      </div>
      <span className="text-center text-white" style={{ fontSize:'.6rem',fontWeight:600,textShadow:'0 1px 3px rgba(0,0,0,.8)',lineHeight:1.3,padding:selected?'1px 4px':'1px 4px',background:selected?'rgba(58,80,88,.8)':'transparent',borderRadius:3,whiteSpace:'nowrap' }}>
        {ic.label}
      </span>
    </div>
  )
}

// ── DRAGGABLE WINDOW ──
function DraggableWindow({ id, win, onClose, onFocus, onMaximize, onMinimize, onMove, onResize, isTerminal }) {
  const titleRef  = useRef(null)
  const resizeRef = useRef(null)
  const cfg       = WIN_CONTENT[id]

  useEffect(() => {
    const tb = titleRef.current
    let ox, oy, dragging = false
    const down = e => {
      if (e.target.closest('[data-dots]')) return
      dragging = true; onFocus()
      ox = e.clientX - win.x; oy = e.clientY - win.y
      document.body.style.cursor = 'move'
      e.preventDefault()
    }
    const move = e => {
      if (!dragging) return
      onMove(Math.max(0, e.clientX - ox), Math.max(28, e.clientY - oy))
    }
    const up = () => { dragging = false; document.body.style.cursor = '' }
    tb.addEventListener('mousedown', down)
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseup', up)
    return () => {
      tb.removeEventListener('mousedown', down)
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseup', up)
    }
  }, [win.x, win.y])

  useEffect(() => {
    const rh = resizeRef.current
    let sx, sy, sw, sh, resizing = false
    const down = e => {
      resizing = true; sx = e.clientX; sy = e.clientY; sw = win.w; sh = win.h
      e.preventDefault(); e.stopPropagation()
    }
    const move = e => { if (!resizing) return; onResize(Math.max(380, sw + e.clientX - sx), Math.max(280, sh + e.clientY - sy)) }
    const up   = () => { resizing = false }
    rh.addEventListener('mousedown', down)
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseup', up)
    return () => {
      rh.removeEventListener('mousedown', down)
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseup', up)
    }
  }, [win.w, win.h])

  return (
    <div
      className="absolute flex flex-col overflow-hidden"
      style={{
        left: win.x, top: win.y, width: win.w, height: win.h,
        zIndex: win.z, borderRadius: 12,
        background: id === 'terminal' ? '#0b120b' : 'rgba(28,28,28,.88)',
        backdropFilter: 'blur(40px) saturate(180%)',
        border: '1px solid rgba(255,255,255,.16)',
        boxShadow: '0 24px 80px rgba(0,0,0,.65),0 0 0 0.5px rgba(255,255,255,.08)',
        animation: 'winOpen .25s cubic-bezier(.34,1.2,.64,1) both',
      }}
      onMouseDown={onFocus}
    >
      {/* Title bar */}
      <div ref={titleRef} className="flex items-center justify-between px-3 flex-shrink-0" style={{ height:40,background:'rgba(255,255,255,.07)',borderBottom:'1px solid rgba(255,255,255,.09)',cursor:'move' }}>
        <div className="flex gap-1.5" data-dots="true">
          {[['#ff5f57','×'],['#febc2e','−'],['#28c840','⤢']].map(([bg,icon],i) => (
            <button key={i} className="flex items-center justify-center rounded-full flex-shrink-0 group" style={{ width:12,height:12,background:bg,border:'none',cursor:'pointer',fontSize:7,color:'transparent',transition:'color .15s' }}
              onClick={i===0?onClose:i===1?onMinimize:onMaximize}
              onMouseEnter={e=>e.currentTarget.style.color='rgba(0,0,0,.5)'}
              onMouseLeave={e=>e.currentTarget.style.color='transparent'}>
              {icon}
            </button>
          ))}
        </div>
        <span style={{ position:'absolute',left:'50%',transform:'translateX(-50%)',fontFamily:"'Syne',sans-serif",fontSize:'.6875rem',fontWeight:600,color:'rgba(255,255,255,.55)',letterSpacing:'.04em',pointerEvents:'none' }}>
          {cfg.title}
        </span>
        <div style={{ width:40 }}/>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden" style={{ scrollbarWidth:'thin',scrollbarColor:'rgba(255,255,255,.2) transparent' }}>
        {isTerminal ? <TerminalBody/> : <div dangerouslySetInnerHTML={{ __html: cfg.html }}/>}
      </div>

      {/* Resize handle */}
      <div ref={resizeRef} className="absolute bottom-0 right-0 cursor-se-resize" style={{ width:16,height:16,zIndex:10 }}>
        <div className="absolute" style={{ bottom:3,right:3,width:8,height:8,borderRight:'2px solid rgba(255,255,255,.22)',borderBottom:'2px solid rgba(255,255,255,.22)',borderRadius:1 }}/>
      </div>
    </div>
  )
}


// ── ENTER BUTTON ──
function EnterButton({ onEnter }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onClick={onEnter}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '.5rem',
        background: hovered ? 'rgba(122,189,120,.3)' : 'rgba(92,122,90,.2)',
        border: `1.5px solid ${hovered ? 'rgba(122,189,120,.8)' : 'rgba(92,122,90,.5)'}`,
        borderRadius: 10,
        padding: '.5rem 1.1rem',
        cursor: 'pointer',
        transition: 'all .2s ease',
        transform: hovered ? 'translateY(-3px)' : 'none',
        boxShadow: hovered ? '0 4px 20px rgba(92,122,90,.4)' : 'none',
        backdropFilter: 'blur(10px)',
        alignSelf: 'center',
        flexShrink: 0,
        marginLeft: 4,
      }}
    >
      <span style={{ fontSize: 16, lineHeight: 1 }}>🌿</span>
      <span style={{
        fontFamily: "'Syne', sans-serif",
        fontSize: '.7rem',
        fontWeight: 700,
        letterSpacing: '.1em',
        textTransform: 'uppercase',
        color: hovered ? '#bce3ba' : 'rgba(184,212,182,.85)',
        whiteSpace: 'nowrap',
      }}>
        Enter Portfolio
      </span>
      <span style={{
        fontSize: '.7rem',
        color: hovered ? '#7abd78' : 'rgba(122,189,120,.5)',
        transition: 'transform .2s, color .2s',
        transform: hovered ? 'translateX(3px)' : 'none',
        display: 'inline-block',
      }}>→</span>
    </button>
  )
}

// ── DOCK ──
function Dock({ items, openWins, onOpen, onEnter }) {
  return (
    <div className="absolute left-1/2 flex items-end gap-1.5 px-3.5 py-1.5" style={{
      bottom: 8,
      transform: 'translateX(-50%)',
      background: 'rgba(255,255,255,.18)',
      backdropFilter: 'blur(30px) saturate(180%)',
      border: '1px solid rgba(255,255,255,.25)',
      borderRadius: 18,
      boxShadow: '0 8px 32px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.3)',
      zIndex: 1000,
    }}>
      {items.map((ic, i) => (
        <DockIcon key={ic.id} ic={ic} isOpen={!!openWins[ic.id] && !openWins[ic.id]?.minimized} onClick={() => onOpen(ic.id)}/>
      ))}
      <div style={{ width:1,height:36,background:'rgba(255,255,255,.25)',margin:'0 6px',alignSelf:'center',flexShrink:0 }}/>
      {/* Enter Portfolio — prominent pill button */}
      <EnterButton onEnter={onEnter}/>
    </div>
  )
}

function DockIcon({ ic, isOpen, onClick }) {
  const ref = useRef(null)
  return (
    <div ref={ref} className="flex flex-col items-center cursor-pointer relative group"
      style={{ transition:'transform .15s cubic-bezier(.34,1.56,.64,1)' }}
      onMouseEnter={e=>e.currentTarget.style.transform='scale(1.35) translateY(-8px)'}
      onMouseLeave={e=>e.currentTarget.style.transform='none'}
      onClick={onClick}>
      <div className="flex items-center justify-center rounded-xl overflow-hidden relative flex-shrink-0" style={{ width:48,height:48,background:ic.color,boxShadow:'0 3px 12px rgba(0,0,0,.35)',fontSize:24 }}>
        <span style={{ position:'relative',zIndex:1 }}>{ic.emoji}</span>
        <div className="absolute top-0 left-0 right-0 pointer-events-none" style={{ height:'50%',background:'linear-gradient(to bottom,rgba(255,255,255,.2),transparent)',borderRadius:'11px 11px 0 0' }}/>
      </div>
      <div className="absolute pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" style={{ bottom:'calc(100% + 10px)',left:'50%',transform:'translateX(-50%)',background:'rgba(0,0,0,.75)',color:'#fff',fontFamily:"'DM Mono',monospace",fontSize:'.625rem',padding:'.25rem .6rem',borderRadius:5,whiteSpace:'nowrap' }}>
        {ic.label}
      </div>
      <div style={{ width:4,height:4,borderRadius:'50%',background:'rgba(255,255,255,.7)',margin:'2px auto 0',opacity:isOpen?1:0,transition:'opacity .2s' }}/>
    </div>
  )
}

// ── TERMINAL BODY ──
const TERM_CMDS = {
  ...terminalCommands,
  exit: () => [{c:'t-m',v:'Close this window with the red button ↖'}],
}

const ASCII = [
  "    _                    ",
  "   / \\   _ __ ___  _   _ ",
  "  / _ \\ | '_ ` _ \\| | | |",
  " / ___ \\| | | | | | |_| |",
  "/_/   \\_\\_| |_| |_|\\__, |",
  "                   |___/ ",
]

function TerminalBody() {
  const bodyRef = useRef(null)
  const inpRef  = useRef(null)
  const hist    = useRef([])
  const hIdx    = useRef(-1)
  const booted  = useRef(false)

  function esc(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;') }
  function al(cls, text, url) {
    const b = bodyRef.current; if (!b) return
    const d = document.createElement('div'); d.className = cls === 't-as' ? 'term-line t-ascii' : 'term-line'
    if (url) d.innerHTML = `<span style="color:#7abd78;text-decoration:underline;cursor:pointer" onclick="window.open('${url}','_blank')">${esc(text)}</span>`
    else     d.innerHTML = `<span class="${cls}">${esc(text)}</span>`
    b.appendChild(d); b.scrollTop = 9999
  }
  function print(lines) { lines.forEach((l,i) => setTimeout(() => al(l.c, l.v, l.u), i * 25)) }
  function printP(cmd) {
    const b = bodyRef.current; if (!b) return
    const d = document.createElement('div'); d.className = 'term-line'
    d.innerHTML = `<span style="color:#5c9e5a">amy@portfolio:~$</span> <span style="color:#d4e8d2">${esc(cmd)}</span>`
    b.appendChild(d)
  }

  useEffect(() => {
    if (booted.current) return
    booted.current = true
    ASCII.forEach((l,i) => setTimeout(() => al('t-as', l), i * 55))
    const intro = [{c:'t-o',v:''},{c:'t-a',v:'  amy-portfolio  v1.0'},{c:'t-m',v:'  ─────────────────────'},{c:'t-o',v:'  Welcome 👀  Type  help'},{c:'t-o',v:''}]
    setTimeout(() => print(intro), ASCII.length * 55 + 80)
    setTimeout(() => inpRef.current?.focus(), 800)
  }, [])

  function run(raw) {
    const cmd = raw.trim().toLowerCase(); if (!cmd) return
    printP(raw.trim())
    if (cmd === 'clear') { bodyRef.current.innerHTML = ''; return }
    const fn = TERM_CMDS[cmd]
    if (fn) print(fn())
    else print([{c:'t-e',v:`command not found: ${cmd}`},{c:'t-m',v:'type help'}])
    setTimeout(() => { if (bodyRef.current) bodyRef.current.scrollTop = 9999 }, 50)
  }

  return (
    <div className="flex flex-col h-full" style={{ background:'#0b120b',fontFamily:"'DM Mono',monospace" }}>
      <style>{`
        .term-line{margin-bottom:.18rem;line-height:1.6;white-space:pre-wrap;word-break:break-word;font-size:.8rem;color:#b0cead}
        .t-a{color:#7abd78;font-weight:500}.t-b{color:#c8e8c6;font-weight:500}
        .t-o{color:#8ab488}.t-m{color:#3e5e3c}.t-w{color:#c9a84a}
        .t-e{color:#c94a4a}.t-as{color:#5c9e5a;font-size:.72rem}.term-line.t-ascii{line-height:1.15;margin-bottom:0;white-space:pre}
      `}</style>
      <div ref={bodyRef} className="flex-1 overflow-y-auto p-5" style={{ scrollbarWidth:'thin',scrollbarColor:'#2a3e2a transparent' }}/>
      <div className="flex items-center gap-2 px-5 py-3 flex-shrink-0" style={{ borderTop:'1px solid #1a2a1a' }}>
        <span style={{ color:'#5c9e5a',fontSize:'.8rem',whiteSpace:'nowrap' }}>amy@portfolio:~$</span>
        <input ref={inpRef} type="text" autoComplete="off" spellCheck={false} placeholder="type a command…"
          className="flex-1 bg-transparent border-none outline-none"
          style={{ fontFamily:"'DM Mono',monospace",fontSize:'.8rem',color:'#d4e8d2',caretColor:'#5c9e5a' }}
          onKeyDown={e => {
            if (e.key === 'Enter') { const v=e.target.value; if(v.trim()){hist.current.unshift(v);hIdx.current=-1}; e.target.value=''; run(v) }
            else if (e.key === 'ArrowUp')   { e.preventDefault(); if(hIdx.current < hist.current.length-1){hIdx.current++;e.target.value=hist.current[hIdx.current]} }
            else if (e.key === 'ArrowDown') { e.preventDefault(); if(hIdx.current > 0){hIdx.current--;e.target.value=hist.current[hIdx.current]}else{hIdx.current=-1;e.target.value=''} }
            else if (e.key === 'Tab')       { e.preventDefault(); const p=e.target.value.trim().toLowerCase();const m=Object.keys(TERM_CMDS).find(k=>k.startsWith(p));if(m)e.target.value=m }
          }}
        />
      </div>
    </div>
  )
}

// ── WINDOW CONTENT ──
const WC = {
  label: s  => `<p style="font-family:'DM Mono',monospace;font-size:.6rem;letter-spacing:.2em;text-transform:uppercase;color:#7abd78;margin-bottom:.75rem;padding-bottom:.5rem;border-bottom:1px solid rgba(255,255,255,.08)">${s}</p>`,
  title: (t,s) => `<div style="font-family:'Cormorant Garamond',serif;font-size:2.25rem;font-weight:700;color:#fff;line-height:1;margin-bottom:.35rem">${t}</div><div style="font-family:'DM Mono',monospace;font-size:.6875rem;letter-spacing:.18em;text-transform:uppercase;color:#7abd78;margin-bottom:1.5rem">${s}</div>`,
  resumeHead: t => `<h2 style="font-family:'DM Mono',monospace;font-size:.65rem;letter-spacing:.18em;text-transform:uppercase;color:#5c7a5a;margin-bottom:.75rem;border-bottom:1px solid #e3ddd0;padding-bottom:.4rem">${t}</h2>`,
  rule:  ()  => `<div style="height:1px;background:rgba(255,255,255,.08);margin:1.25rem 0"></div>`,
  tag:   t   => `<span style="font-family:'DM Mono',monospace;font-size:.575rem;color:#7abd78;background:rgba(92,122,90,.2);border:1px solid rgba(92,122,90,.3);padding:.2rem .55rem;letter-spacing:.08em;text-transform:uppercase;border-radius:3px;margin-right:.35rem">${t}</span>`,
}

const esc = t => String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
const linkBtn = ([e,l,h]) => `<a href="${h}" target="_blank" rel="noreferrer" class="dk-link">${e} ${esc(l)}</a>`
const contactLinks = [['🐙', profile.githubLabel, profile.github], ['📧', profile.email, `mailto:${profile.email}`]]

const WIN_CONTENT = {
  about: {
    title: 'About Me', w: 540, h: 520,
    html: `<div style="padding:2rem 2.25rem;color:#e8f0e6;font-family:'Syne',sans-serif">
      ${WC.title(`Hi, I'm <em style="font-style:italic;color:#7abd78">${esc(profile.firstName)}.</em>`, `${esc(profile.title)} · ${esc(profile.location)}`)}
      <div style="font-size:.9375rem;color:rgba(232,240,230,.65);line-height:1.8">
        ${profile.about.map((para,i)=>`<p${i?' style="margin-top:1rem"':''}>${esc(para)}</p>`).join('')}
      </div>
      ${WC.rule()}
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:.75rem;margin-bottom:1.25rem">
        ${stats.map(([n,l])=>`<div style="text-align:center;padding:.75rem;border:1px solid rgba(255,255,255,.1);border-radius:8px"><div style="font-family:'Cormorant Garamond',serif;font-size:2rem;font-weight:700;color:#7abd78;line-height:1">${esc(n)}</div><div style="font-family:'DM Mono',monospace;font-size:.55rem;color:rgba(232,240,230,.4);letter-spacing:.15em;text-transform:uppercase;margin-top:.25rem">${esc(l)}</div></div>`).join('')}
      </div>
      ${profile.openToWork ? `<div style="display:inline-flex;align-items:center;gap:.5rem;background:rgba(92,122,90,.2);border:1px solid rgba(92,122,90,.4);padding:.4rem .9rem;border-radius:4px;font-family:'DM Mono',monospace;font-size:.625rem;letter-spacing:.12em;text-transform:uppercase;color:#7abd78">
        <span style="width:6px;height:6px;border-radius:50%;background:#7abd78;box-shadow:0 0 8px #7abd78;animation:pulse 2s ease-in-out infinite;display:inline-block"></span>
        Open to new opportunities
      </div>` : ''}
    </div>`
  },
  exp: {
    title: 'Experience', w: 620, h: 560,
    html: `<div style="padding:2rem 2.25rem;color:#e8f0e6;font-family:'Syne',sans-serif">
      ${WC.title('Work <em style="font-style:italic;color:#7abd78">History</em>', esc(profile.location))}
      ${experiences.map(e=>`
        <div style="padding:1.25rem 0;border-bottom:1px solid rgba(255,255,255,.08)">
          <div style="font-family:'DM Mono',monospace;font-size:.625rem;color:#7abd78;letter-spacing:.12em;margin-bottom:.3rem">${esc(e.date)}</div>
          <div style="font-family:'Cormorant Garamond',serif;font-size:1.25rem;font-weight:700;color:#fff;margin-bottom:.2rem">${esc(e.title)}</div>
          <div style="font-size:.8125rem;color:rgba(232,240,230,.4);margin-bottom:.75rem">${esc(e.company)} · ${esc(e.country)}</div>
          <ul style="list-style:none;display:flex;flex-direction:column;gap:.4rem">${e.points.map(pt=>`<li style="font-size:.8125rem;color:rgba(232,240,230,.65);line-height:1.65;padding-left:1rem;position:relative"><span style="position:absolute;left:0;color:#7abd78;font-family:'DM Mono',monospace;font-size:.7rem">—</span>${esc(pt)}</li>`).join('')}</ul>
        </div>
      `).join('')}
    </div>`
  },
  skills: {
    title: 'Technical Skills', w: 640, h: 560,
    html: `<div style="padding:2rem 2.25rem;color:#e8f0e6;font-family:'Syne',sans-serif">
      ${WC.title('Tech <em style="font-style:italic;color:#7abd78">Stack</em>','Languages, Frameworks & Tools')}
      ${skillGroups.map(g=>`
        <div style="margin-bottom:1.5rem">
          ${WC.label(esc(g.cat))}
          <div style="display:flex;flex-wrap:wrap;gap:.5rem">
            ${g.items.map(({icon,name,color,variant='plain'})=> icon ? `
              <div class="skill-card-item" style="--c:${color}">
                <i class="devicon-${icon}-${variant}"></i>
                <span>${esc(name)}</span>
              </div>
            ` : WC.tag(esc(name))).join('')}
          </div>
        </div>
      `).join('')}
    </div>`
  },
  projects: {
    title: 'Projects', w: 580, h: 540,
    html: `<div style="padding:2rem 2.25rem;color:#e8f0e6;font-family:'Syne',sans-serif">
      ${WC.title('Side <em style="font-style:italic;color:#7abd78">Projects</em>', `${projects.length} Chrome extensions`)}
      ${projects.map(p=>`
        <div class="dk-card">
          <div style="font-family:'DM Mono',monospace;font-size:.625rem;color:#7abd78;letter-spacing:.15em;margin-bottom:.4rem">${esc(p.num)} /</div>
          <div style="font-family:'Cormorant Garamond',serif;font-size:1.375rem;font-weight:700;color:#fff;margin-bottom:.5rem">${esc(p.name)}</div>
          <div style="font-size:.8125rem;color:rgba(232,240,230,.65);line-height:1.65;margin-bottom:.75rem">${esc(p.desc)}</div>
          <div style="margin-bottom:.75rem">${p.tags.map(t=>WC.tag(esc(t))).join('')}</div>
          ${p.link ? `<a href="${p.link.url}" target="_blank" rel="noreferrer" style="font-family:'DM Mono',monospace;font-size:.6875rem;color:#7abd78;text-decoration:none;letter-spacing:.1em">${esc(p.link.label)} →</a>` : ''}
        </div>
      `).join('')}
    </div>`
  },
  contact: {
    title: 'Contact', w: 500, h: 360,
    html: `<div style="padding:2rem 2.25rem;color:#e8f0e6;font-family:'Syne',sans-serif">
      ${WC.title('Let\'s <em style="font-style:italic;color:#7abd78">connect.</em>','Projects, opportunities & collaborations')}
      <div style="display:flex;gap:1rem;margin-bottom:1.5rem;flex-wrap:wrap">${contactLinks.map(linkBtn).join('')}</div>
      ${WC.rule()}
      <p style="font-size:.875rem;color:rgba(232,240,230,.65);line-height:1.7">Prefer a form? Click <strong style="color:#fff">🌿 Enter Portfolio</strong> in the dock and use the contact form at the bottom of the page.</p>
    </div>`
  },
  resume: {
    title: `Resume — ${profile.name}`, w: 620, h: 640,
    html: `<div style="background:#1a1a1a;min-height:100%;display:flex;flex-direction:column;align-items:center;padding:1.5rem 1rem">
      <div style="width:100%;max-width:540px;background:#fff;border-radius:4px;box-shadow:0 8px 40px rgba(0,0,0,.6);padding:2.5rem 2.25rem;color:#1e1c18;font-family:'Syne',sans-serif">
        <div style="border-bottom:2px solid #3a5038;padding-bottom:1.25rem;margin-bottom:1.5rem">
          <h1 style="font-family:'Cormorant Garamond',serif;font-size:2rem;font-weight:700;color:#1e1c18;margin-bottom:.2rem">${esc(profile.name)}</h1>
          <p style="font-family:'DM Mono',monospace;font-size:.65rem;color:#5c7a5a;letter-spacing:.12em;text-transform:uppercase;margin-bottom:.5rem">${esc(profile.title)}</p>
          <div style="display:flex;flex-wrap:wrap;gap:.5rem 1.5rem;font-family:'DM Mono',monospace;font-size:.625rem;color:#948e86">
            <span>📧 ${esc(profile.email)}</span>
            <span>🐙 ${esc(profile.githubLabel)}</span>
            <span>📍 ${esc(profile.location)}</span>
          </div>
        </div>
        <div style="margin-bottom:1.5rem">
          ${WC.resumeHead('Experience')}
          ${experiences.map(e=>`<div style="margin-bottom:1rem"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:1rem"><strong style="font-size:.875rem;color:#1e1c18">${esc(e.title)}</strong><span style="font-family:'DM Mono',monospace;font-size:.6rem;color:#948e86;white-space:nowrap">${esc(e.date)}</span></div><div style="font-size:.75rem;color:#5c7a5a;margin-bottom:.25rem">${esc(e.company)}</div><div style="font-size:.8rem;color:#4a4640;line-height:1.6">${esc(e.summary)}</div></div>`).join('')}
        </div>
        <div style="margin-bottom:1.5rem">
          ${WC.resumeHead('Projects')}
          ${projects.map(p=>`<div style="margin-bottom:.6rem"><strong style="font-size:.875rem;color:#1e1c18">${esc(p.name)}</strong><span style="font-size:.8rem;color:#4a4640"> — ${esc(p.short)}</span></div>`).join('')}
        </div>
        <div>
          ${WC.resumeHead('Skills')}
          <div style="display:flex;flex-wrap:wrap;gap:.35rem">
            ${skillList.map(sk=>`<span style="font-family:'DM Mono',monospace;font-size:.575rem;color:#4a4640;border:1px solid #ddd3c3;padding:.2rem .55rem;border-radius:3px">${esc(sk)}</span>`).join('')}
          </div>
        </div>
      </div>
    </div>`
  },
  terminal: {
    title: 'Terminal — amy@portfolio',
    w: 620, h: 440,
    isTerminal: true,
    html: '',
  },
}

// CSS for window open animation — injected globally once
if (typeof document !== 'undefined' && !document.getElementById('desktop-styles')) {
  const s = document.createElement('style')
  s.id = 'desktop-styles'
  s.textContent = `
    @keyframes winOpen { from{opacity:0;transform:scale(.88)} to{opacity:1;transform:none} }
    @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }
    .skill-card-item{display:flex;flex-direction:column;align-items:center;gap:.3rem;padding:.75rem .6rem;border:1px solid rgba(255,255,255,.1);border-radius:8px;cursor:default;transition:background .2s,border-color .2s;min-width:64px}
    .skill-card-item i{font-size:1.75rem;color:rgba(232,240,230,.35);filter:grayscale(1);transition:color .3s,filter .3s}
    .skill-card-item span{font-family:'DM Mono',monospace;font-size:.55rem;letter-spacing:.08em;text-transform:uppercase;color:rgba(232,240,230,.35);text-align:center}
    .skill-card-item:hover{background:rgba(92,122,90,.15);border-color:rgba(92,122,90,.4)}
    .skill-card-item:hover i{color:var(--c);filter:none}
    .dk-card{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:1.25rem;margin-bottom:1rem;transition:background .2s,border-color .2s}
    .dk-card:hover{background:rgba(92,122,90,.12);border-color:rgba(92,122,90,.35)}
    .dk-link{display:inline-flex;align-items:center;gap:.5rem;font-family:'DM Mono',monospace;font-size:.75rem;color:#7abd78;text-decoration:none;border:1px solid rgba(92,122,90,.4);padding:.5rem 1rem;border-radius:6px;transition:background .2s}
    .dk-link:hover{background:rgba(92,122,90,.15)}
  `
  document.head.appendChild(s)
}
