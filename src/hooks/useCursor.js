import { useEffect, useRef } from 'react'

export function useCursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    let mx = -100, my = -100, rx = -100, ry = -100
    const onMove = e => { mx = e.clientX; my = e.clientY }
    document.addEventListener('mousemove', onMove)

    let raf
    const animate = () => {
      if (dotRef.current)  { dotRef.current.style.left  = mx + 'px'; dotRef.current.style.top  = my + 'px' }
      if (ringRef.current) {
        rx += (mx - rx) * 0.11; ry += (my - ry) * 0.11
        ringRef.current.style.left = rx + 'px'; ringRef.current.style.top = ry + 'px'
      }
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)
    return () => { document.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf) }
  }, [])

  return { dotRef, ringRef }
}
