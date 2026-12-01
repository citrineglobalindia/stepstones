import { useEffect, useRef } from 'react'

/** Flowing golden wave ribbons + drifting particles, drawn on a canvas. */
export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!
    const ctx = c.getContext('2d')!
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, raf = 0, t = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const mouse = { x: 0.5, y: 0.5 }
    const particles = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.4 + 0.3, s: Math.random() * 0.0004 + 0.0001, o: Math.random() * 0.6 + 0.2 }))
    const resize = () => {
      w = c.clientWidth; h = c.clientHeight
      c.width = w * dpr; c.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const onMove = (e: MouseEvent) => { mouse.x = e.clientX / window.innerWidth; mouse.y = e.clientY / window.innerHeight }
    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove)
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const lines = 28
      for (let i = 0; i < lines; i++) {
        const p = i / lines
        const grad = ctx.createLinearGradient(0, 0, w, 0)
        grad.addColorStop(0, 'rgba(245,159,10,0)')
        grad.addColorStop(0.35, `rgba(251,191,36,${0.05 + p * 0.25})`)
        grad.addColorStop(0.7, `rgba(234,124,12,${0.05 + p * 0.2})`)
        grad.addColorStop(1, 'rgba(245,159,10,0)')
        ctx.strokeStyle = grad
        ctx.lineWidth = 1
        ctx.beginPath()
        for (let x = 0; x <= w; x += 8) {
          const nx = x / w
          const amp = h * (0.12 + 0.05 * Math.sin(t * 0.5 + p * 3)) * (1 + (mouse.y - 0.5) * 0.4)
          const y = h * (0.62 - nx * 0.25) + Math.sin(nx * 4 + t + p * 2.2) * amp * (0.4 + p) + Math.cos(nx * 7 - t * 0.7 + p) * 20 + (mouse.x - 0.5) * 40 * p
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.stroke()
      }
      for (const pt of particles) {
        pt.y -= pt.s; if (pt.y < 0) pt.y = 1
        ctx.beginPath()
        ctx.fillStyle = `rgba(251,191,36,${pt.o * (0.5 + 0.5 * Math.sin(t * 2 + pt.x * 10))})`
        ctx.arc(pt.x * w, pt.y * h, pt.r, 0, Math.PI * 2)
        ctx.fill()
      }
      t += 0.006
      if (!reduce) raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); window.removeEventListener('mousemove', onMove) }
  }, [])
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden />
}
