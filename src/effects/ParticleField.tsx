import { useEffect, useRef } from 'react'

type Particle = { x: number; y: number; vx: number; vy: number; speed: number; size: number; alpha: number; phase: number }

/** A small, time-based wind field. Only one visible canvas runs at a time. */
export function ParticleField({ motion, underwater = false }: { motion: boolean; underwater?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d', { alpha: true })
    if (!canvas || !context) return
    let width = 0, height = 0, frame = 0, previous = 0, visible = false
    let particles: Particle[] = []
    const pointer = { x: -1000, y: -1000, dx: 0, dy: 0 }
    const coarse = window.matchMedia('(pointer: coarse)').matches

    function draw(now: number) {
      if (!context || !canvas) return
      const step = previous ? Math.min((now - previous) / 16.667, 2) : 1
      previous = now
      context.clearRect(0, 0, width, height)
      for (const p of particles) {
        if (motion) {
          const dx = p.x - pointer.x, dy = p.y - pointer.y
          const distance = Math.hypot(dx, dy)
          if (distance < 135 && distance > 1) {
            const force = (1 - distance / 135) * 0.07
            p.vx += (pointer.dx * .07 + dx / distance * .7 - dy / distance * .3) * force * step
            p.vy += (pointer.dy * .07 + dy / distance * .7 + dx / distance * .3) * force * step
          }
          p.vx *= Math.pow(.982, step)
          p.vy *= Math.pow(.982, step)
          p.x += (p.vx + Math.sin(now * .00015 + p.phase) * .13 + (underwater ? .025 : .1)) * step
          p.y += (p.vy + p.speed * (underwater ? -.33 : 1)) * step
          if (p.y > height + 5) p.y = -5
          if (p.y < -6) p.y = height + 4
          if (p.x > width + 5) p.x = -5
          if (p.x < -6) p.x = width + 4
        }
        context.fillStyle = `rgba(${underwater ? '149,185,199' : '226,236,244'},${p.alpha})`
        context.beginPath()
        context.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        context.fill()
      }
      pointer.dx *= .91; pointer.dy *= .91
      frame = motion && visible && !document.hidden ? requestAnimationFrame(draw) : 0
    }
    function resize() {
      if (!canvas || !context) return
      const rect = canvas.getBoundingClientRect()
      width = rect.width; height = rect.height
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(coarse ? 32 : 145, Math.round(width * height / (underwater ? 14000 : 8500)))
      particles = Array.from({ length: count }, () => ({ x: Math.random() * width, y: Math.random() * height, vx: 0, vy: 0, speed: .15 + Math.random() * .45, size: .4 + Math.random() * .95, alpha: .12 + Math.random() * .36, phase: Math.random() * 6.28 }))
      if (!frame) draw(performance.now())
    }
    function sync() {
      if (motion && visible && !document.hidden) {
        if (!frame) { previous = 0; frame = requestAnimationFrame(draw) }
      } else { cancelAnimationFrame(frame); frame = 0 }
    }
    function move(event: PointerEvent) {
      if (!visible || !motion) return
      const rect = canvas!.getBoundingClientRect()
      const x = event.clientX - rect.left, y = event.clientY - rect.top
      pointer.dx = Math.max(-35, Math.min(35, x - pointer.x))
      pointer.dy = Math.max(-35, Math.min(35, y - pointer.y))
      pointer.x = x; pointer.y = y
    }
    function leave() { pointer.x = -1000; pointer.y = -1000 }
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    observer.observe(canvas)
    document.addEventListener('visibilitychange', sync)
    if (motion) {
      window.addEventListener('pointermove', move, { passive: true })
      document.addEventListener('pointerleave', leave)
    }
    resize()
    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect(); observer.disconnect()
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [motion, underwater])
  return <div className={`particle-field ${underwater ? 'particle-field--underwater' : ''}`} aria-hidden="true"><canvas ref={canvasRef} /></div>
}
