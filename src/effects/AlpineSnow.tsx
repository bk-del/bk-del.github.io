import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { AlpineWind, clamp, snowLayers } from './alpineWind'

type QuietZone = { left: number; right: number; top: number; bottom: number }

// Soft powder sprites are rasterized once, avoiding per-particle canvas filters.
function makeSprites() {
  return snowLayers.map((_, i) => {
    const sprite = document.createElement('canvas')
    sprite.width = 32
    sprite.height = 32
    const ctx = sprite.getContext('2d')!
    const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 15)
    gradient.addColorStop(0, 'rgba(224,236,244,.95)')
    gradient.addColorStop(i === 1 ? 0.35 : 0.15, 'rgba(224,236,244,.55)')
    gradient.addColorStop(1, 'rgba(224,236,244,0)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 32, 32)
    return sprite
  })
}

/** Hero-only weather. Geometry is cached until scroll/resize; animation stays
 * outside React and sleeps offscreen, in hidden tabs, and with motion disabled. */
export function AlpineSnow({ motion, progress }: { motion: boolean; progress: RefObject<number> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d', { alpha: true })
    const hero = canvas?.closest<HTMLElement>('.hero')
    if (!canvas || !ctx || !hero) return
    const image = hero.querySelector<HTMLImageElement>('.alpine-image')!
    const quietElements = [
      ...hero.querySelectorAll<HTMLElement | SVGElement>('.hero-copy > *, .hero-footer, .hero-side-note'),
    ]
    const header = document.querySelector<HTMLElement>('header')
    if (header) quietElements.push(header)
    const sprites = makeSprites()
    const device = window.matchMedia('(max-width: 900px), (pointer: coarse)')
    const coarse = window.matchMedia('(pointer: coarse)')
    let field = new AlpineWind(1, 1, device.matches)
    let bounds = canvas.getBoundingClientRect()
    let zones: QuietZone[] = []
    let frame = 0,
      previous = 0,
      visible = false,
      dirty = true,
      disposed = false
    let dpr = 1,
      parallaxX = 0,
      parallaxY = 0
    let drawInterval = 0,
      lastPaint = 0,
      slowFrames = 0

    function geometry() {
      bounds = canvas!.getBoundingClientRect()
      zones = quietElements
        .filter((element) => element.getClientRects().length)
        .map((element) => {
          const rect = element.getBoundingClientRect()
          return {
            left: rect.left - bounds.left - 8,
            right: rect.right - bounds.left + 8,
            top: rect.top - bounds.top - 6,
            bottom: rect.bottom - bounds.top + 6,
          }
        })
      // Anchor emitters to the actual image crop and scene ascent, including the
      // separate mobile artwork. Coordinates trace the snow beside the skier.
      const rect = image.getBoundingClientRect()
      const mobileImage = image.currentSrc.includes('alpine-mobile')
      const naturalWidth = mobileImage ? 900 : 1672,
        naturalHeight = mobileImage ? 873 : 941
      const scale = Math.max(rect.width / naturalWidth, rect.height / naturalHeight)
      const positionX = window.innerWidth <= 900 ? 0.18 : 0.5
      const offsetX = rect.left - bounds.left + (rect.width - naturalWidth * scale) * positionX
      const offsetY = rect.top - bounds.top + (rect.height - naturalHeight * scale) * 0.5
      const ridge = mobileImage
        ? [
            [225, 578],
            [340, 590],
            [440, 589],
            [540, 628],
            [660, 686],
          ]
        : [
            [440, 622],
            [570, 641],
            [690, 645],
            [790, 685],
            [925, 757],
          ]
      field.ridge = ridge.map(([x, y]) => ({ x: offsetX + x * scale, y: offsetY + y * scale }))
      dirty = false
    }

    function paint() {
      ctx!.clearRect(0, 0, field.width, field.height)
      for (const p of field.particles) {
        if (p.layer === 3 && (!motion || !field.ridge.length)) continue
        const layer = snowLayers[p.layer]
        const x = p.x + parallaxX * layer.parallax,
          y = p.y + parallaxY * layer.parallax
        let alpha = p.alpha * (p.reserve ? 0.12 + field.progress * 0.68 : 1)
        if (p.layer === 3)
          alpha *= Math.sin(clamp(p.age / p.life) * Math.PI) ** 2 * (0.18 + field.gust * 0.82)
        // Feathered quiet areas protect individual text blocks, even the
        // absolutely positioned mobile copy, without a visible rectangular mask.
        for (const zone of zones) {
          const dx = Math.max(zone.left - x, 0, x - zone.right)
          const dy = Math.max(zone.top - y, 0, y - zone.bottom)
          alpha *= 0.08 + 0.92 * clamp(Math.hypot(dx, dy) / 32)
          if (alpha < 0.003) break
        }
        if (alpha < 0.003) continue
        const size = p.size * (1 - field.progress * 0.12)
        const streak =
          p.layer === 0 ? 1 : 1 + Math.min(2.4, Math.hypot(p.vx, p.vy) / (p.layer === 3 ? 34 : 85))
        ctx!.globalAlpha = alpha
        ctx!.save()
        ctx!.translate(x, y)
        ctx!.rotate(Math.atan2(p.vy, p.vx))
        ctx!.drawImage(sprites[p.layer], -size * streak * 2, -size * 1.6, size * streak * 4, size * 3.2)
        ctx!.restore()
      }
      ctx!.globalAlpha = 1
    }

    function draw(now: number) {
      frame = 0
      if (!motion || !visible || document.hidden) return
      if (now - lastPaint < drawInterval) {
        frame = requestAnimationFrame(draw)
        return
      }
      const elapsed = previous ? (now - previous) / 1000 : 1 / 60
      previous = now
      lastPaint = now
      // Sustained slow frames lower redraw frequency; never run catch-up frames.
      if (!device.matches && drawInterval === 0) {
        slowFrames = elapsed > 0.027 ? slowFrames + 1 : Math.max(0, slowFrames - 1)
        if (slowFrames > 45) drawInterval = 1000 / 30 - 2
      }
      if (dirty) geometry()
      field.step(elapsed, progress.current)
      const ease = 1 - Math.exp(-Math.min(elapsed, 0.04) * 2)
      const pointer = field.pointer
      parallaxX += ((pointer.active ? pointer.x / field.width - 0.5 : 0) - parallaxX) * ease
      parallaxY += ((pointer.active ? pointer.y / field.height - 0.5 : 0) - parallaxY) * ease
      paint()
      frame = requestAnimationFrame(draw)
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect()
      if (rect.width < 1 || rect.height < 1) return
      dpr = Math.min(window.devicePixelRatio || 1, device.matches ? 1.25 : 1.5)
      canvas!.width = Math.round(rect.width * dpr)
      canvas!.height = Math.round(rect.height * dpr)
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      field = new AlpineWind(rect.width, rect.height, device.matches)
      drawInterval = device.matches ? 1000 / 30 - 2 : 0
      geometry()
      // Initialize terrain particles on the ridge instead of across the sky.
      for (const particle of field.particles) if (particle.layer === 3) particle.age = particle.life
      paint()
      sync()
    }
    function sync() {
      if (motion && visible && !document.hidden) {
        if (!frame) {
          previous = 0
          lastPaint = 0
          dirty = true
          frame = requestAnimationFrame(draw)
        }
      } else {
        cancelAnimationFrame(frame)
        frame = 0
        field.leave()
      }
    }
    function move(event: PointerEvent) {
      if (!motion || !visible || coarse.matches || event.pointerType === 'touch') return
      if (dirty) geometry()
      const x = event.clientX - bounds.left,
        y = event.clientY - bounds.top
      if (x < 0 || y < 0 || x > field.width || y > field.height) {
        field.leave()
        return
      }
      field.move(x, y, event.timeStamp)
    }
    function leave() {
      field.leave()
    }
    function invalidate() {
      dirty = true
      field.leave()
      if (!motion) {
        geometry()
        paint()
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    const resizer = new ResizeObserver(resize)
    observer.observe(canvas)
    resizer.observe(canvas)
    document.addEventListener('visibilitychange', sync)
    window.addEventListener('scroll', invalidate, { passive: true })
    window.addEventListener('resize', invalidate)
    image.addEventListener('load', invalidate)
    device.addEventListener('change', resize)
    if (motion) {
      window.addEventListener('pointermove', move, { passive: true })
      document.addEventListener('pointerleave', leave)
      window.addEventListener('blur', leave)
    }
    void document.fonts.ready.then(() => {
      if (!disposed) invalidate()
    })
    resize()
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      resizer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      window.removeEventListener('scroll', invalidate)
      window.removeEventListener('resize', invalidate)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      window.removeEventListener('blur', leave)
      image.removeEventListener('load', invalidate)
      device.removeEventListener('change', resize)
    }
  }, [motion, progress])
  return (
    <div className="particle-field alpine-snow" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  )
}
