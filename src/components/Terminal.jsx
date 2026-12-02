import { useEffect, useRef, useState } from 'react'
import { terminalCommands } from '../constants'

const ASCII = [
  "    _                    ",
  "   / \\   _ __ ___  _   _ ",
  "  / _ \\ | '_ ` _ \\| | | |",
  " / ___ \\| | | | | | |_| |",
  "/_/   \\_\\_| |_| |_|\\__, |",
  "                   |___/ ",
]

export default function Terminal({ open, onClose }) {
  const bodyRef  = useRef(null)
  const inputRef = useRef(null)
  const histRef  = useRef([])
  const hIdxRef  = useRef(-1)
  const openedAt = useRef(0)

  function esc(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;') }

  function appendLine(cls, text, url) {
    const body = bodyRef.current
    if (!body) return
    const d = document.createElement('div')
    d.className = cls === 't-as' ? 't-line t-ascii' : 't-line'
    if (url) d.innerHTML = `<span class="t-x" onclick="window.open('${url}','_blank')">${esc(text)}</span>`
    else      d.innerHTML = `<span class="${cls}">${esc(text)}</span>`
    body.appendChild(d)
    body.scrollTop = 9999
  }

  function printLines(lines, delay = 0) {
    lines.forEach((l, i) => setTimeout(() => appendLine(l.c, l.v, l.u), delay + i * 25))
  }

  function printPrompt(cmd) {
    const body = bodyRef.current
    if (!body) return
    const d = document.createElement('div')
    d.className = 't-line'
    d.innerHTML = `<span class="t-p">amy@portfolio:~$</span> <span class="t-c">${esc(cmd)}</span>`
    body.appendChild(d)
  }

  function boot() {
    const body = bodyRef.current
    if (!body) return
    body.innerHTML = ''
    ASCII.forEach((l, i) => setTimeout(() => appendLine('t-as', l), i * 55))
    const intro = [
      { c:'t-o', v:'' },
      { c:'t-a', v:'  amy-portfolio terminal  v1.0' },
      { c:'t-m', v:'  ──────────────────────────────' },
      { c:'t-o', v:'  Welcome, curious visitor! 👀' },
      { c:'t-o', v:'  You found the secret terminal.' },
      { c:'t-o', v:'' },
      { c:'t-m', v:'  Type  help  to get started.' },
      { c:'t-o', v:'' },
    ]
    setTimeout(() => printLines(intro), ASCII.length * 55 + 80)
    setTimeout(() => inputRef.current?.focus(), ASCII.length * 55 + intro.length * 25 + 160)
  }

  function run(raw) {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return
    printPrompt(raw.trim())
    if (cmd === 'clear') { bodyRef.current.innerHTML = ''; return }
    if (cmd === 'exit')  { onClose(); return }
    const fn = terminalCommands[cmd]
    if (fn) printLines(fn())
    else printLines([{ c:'t-e', v:`command not found: ${cmd}` },{ c:'t-m', v:'type help for available commands' }])
    setTimeout(() => { if (bodyRef.current) bodyRef.current.scrollTop = 9999 }, 50)
  }

  function handleKey(e) {
    if (e.key === 'Enter') {
      const v = e.target.value
      if (v.trim()) { histRef.current.unshift(v); hIdxRef.current = -1 }
      e.target.value = ''; run(v)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (hIdxRef.current < histRef.current.length - 1) { hIdxRef.current++; e.target.value = histRef.current[hIdxRef.current] }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (hIdxRef.current > 0) { hIdxRef.current--; e.target.value = histRef.current[hIdxRef.current] }
      else { hIdxRef.current = -1; e.target.value = '' }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const partial = e.target.value.trim().toLowerCase()
      const match = Object.keys(terminalCommands).find(k => k.startsWith(partial))
      if (match) e.target.value = match
    }
  }

  useEffect(() => {
    if (open) { openedAt.current = Date.now(); boot() }
  }, [open])

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className={`term-overlay ${open ? 'open' : ''}`} onClick={e => {
      // Ignore the backdrop for a moment after opening, so an extra click on the logo doesn't close it straight away
      if (e.target === e.currentTarget && Date.now() - openedAt.current > 1000) onClose()
    }}>
      <div className="term-box">
        {/* Title bar */}
        <div className="flex items-center justify-between px-4 py-2 border-b" style={{ background:'#101810', borderColor:'#1e2e1e' }}>
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full cursor-pointer" style={{ background:'#c94a4a' }} onClick={onClose}/>
            <div className="w-2.5 h-2.5 rounded-full" style={{ background:'#c9a84a' }}/>
            <div className="w-2.5 h-2.5 rounded-full" style={{ background:'#4a9a4a' }}/>
          </div>
          <span className="font-mono text-xs tracking-widest uppercase" style={{ color:'#3a5a38' }}>amy@portfolio ~ terminal</span>
          <span className="font-mono text-xs" style={{ color:'#2a3e2a' }}>esc to close</span>
        </div>

        {/* Output body */}
        <div className="term-body" ref={bodyRef}/>

        {/* Input row */}
        <div className="flex items-center gap-2 px-5 py-3 border-t" style={{ borderColor:'#1a2a1a' }}>
          <span className="t-p font-mono text-xs whitespace-nowrap">amy@portfolio:~$</span>
          <input
            ref={inputRef}
            type="text"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            placeholder="type a command…"
            onKeyDown={handleKey}
            className="flex-1 bg-transparent border-none outline-none font-mono text-xs"
            style={{ color:'#d4e8d2', caretColor:'#5c9e5a' }}
          />
        </div>
      </div>
    </div>
  )
}
