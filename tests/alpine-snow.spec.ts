import { test, expect } from '@playwright/test'
import { AlpineWind } from '../src/effects/alpineWind'

function seeded() {
  let seed = 42
  return () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296 }
}

test('pointer velocity leaves a directional wake, turns curl, and wind recovers smoothly', () => {
  const baseline = new AlpineWind(1440, 900, false, seeded())
  const disturbed = new AlpineWind(1440, 900, false, seeded())
  for (const field of [baseline, disturbed]) Object.assign(field.particles[0], { x: 780, y: 450, layer: 1 })
  disturbed.move(690, 450, 1000)
  disturbed.move(750, 450, 1050)
  for (let i = 0; i < 24; i++) { baseline.step(1 / 60, 0); disturbed.step(1 / 60, 0) }
  expect(disturbed.particles[0].x - baseline.particles[0].x).toBeGreaterThan(5)
  expect(disturbed.particles[0].vx - baseline.particles[0].vx).toBeGreaterThan(10)
  disturbed.move(750, 390, 1100)
  expect(disturbed.wakes.some(wake => Math.abs(wake.spin) > 0)).toBe(true)
  disturbed.leave()
  const before = disturbed.particles[0].vx
  disturbed.step(1 / 60, 0)
  expect(Math.abs(disturbed.particles[0].vx - before)).toBeLessThan(12)
  for (let i = 0; i < 600; i++) { baseline.step(1 / 60, 0); disturbed.step(1 / 60, 0) }
  expect(disturbed.wakes).toHaveLength(0)
  expect(Math.abs(disturbed.particles[0].vx - baseline.particles[0].vx)).toBeLessThan(10)
})

test('scroll strengthens weather gradually and compact devices have a bounded pool', () => {
  const calm = new AlpineWind(1440, 900, false, seeded())
  const exposed = new AlpineWind(1440, 900, false, seeded())
  exposed.step(1 / 60, 1)
  expect(exposed.progress).toBeLessThan(.04)
  for (let i = 0; i < 240; i++) { calm.step(1 / 60, 0); exposed.step(1 / 60, 1) }
  const meanSpeed = (field: AlpineWind) => field.particles.reduce((sum, p) => sum + p.vx, 0) / field.particles.length
  expect(meanSpeed(exposed)).toBeGreaterThan(meanSpeed(calm) * 1.15)
  expect(meanSpeed(exposed)).toBeLessThan(meanSpeed(calm) * 1.6)
  const compact = new AlpineWind(390, 844, true, seeded())
  expect(compact.particles.length).toBeLessThan(81)
  for (let i = 0; i < 300; i++) compact.move(i % 390, 400, 1000 + i * 30)
  expect(compact.wakes.length).toBeLessThanOrEqual(10)
})

declare global {
  interface Window { snowReview: { paints: number; draws: number; lastDraws: number; durations: number[]; intervals: number[]; lastPaint: number } }
}

test('hero snow renders within budget, reveals nodes, and sleeps when disabled or offscreen', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.addInitScript(() => {
    window.snowReview = { paints: 0, draws: 0, lastDraws: 0, durations: [], intervals: [], lastPaint: 0 }
    const clear = CanvasRenderingContext2D.prototype.clearRect
    CanvasRenderingContext2D.prototype.clearRect = function (...args) {
      if (this.canvas.closest('.alpine-snow')) {
        const review = window.snowReview, now = performance.now()
        review.paints++; review.lastDraws = review.draws; review.draws = 0
        if (review.lastPaint) review.intervals.push(now - review.lastPaint)
        review.lastPaint = now
      }
      return clear.apply(this, args)
    }
    const draw = CanvasRenderingContext2D.prototype.drawImage
    CanvasRenderingContext2D.prototype.drawImage = function (this: CanvasRenderingContext2D, ...args: [CanvasImageSource, number, number, ...number[]]) {
      if (this.canvas.closest('.alpine-snow')) window.snowReview.draws++
      return Reflect.apply(draw, this, args)
    }
    const raf = window.requestAnimationFrame
    window.requestAnimationFrame = callback => raf(time => {
      const paints = window.snowReview.paints, start = performance.now()
      callback(time)
      if (window.snowReview.paints > paints) window.snowReview.durations.push(performance.now() - start)
    })
  })
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto('/')
  const canvas = page.locator('.alpine-snow canvas')
  await expect(canvas).toBeVisible()
  await expect.poll(() => page.evaluate(() => window.snowReview.paints)).toBeGreaterThan(30)
  const initial = await canvas.evaluate(node => (node as HTMLCanvasElement).toDataURL())
  await page.mouse.move(700, 360)
  for (let i = 0; i < 16; i++) {
    await page.mouse.move(700 + i * 28, 360 + Math.sin(i * .5) * 80)
    await page.waitForTimeout(25)
  }
  expect(await canvas.evaluate(node => (node as HTMLCanvasElement).toDataURL())).not.toEqual(initial)
  const stop = page.locator('.route-stop-1')
  const circle = await stop.locator('circle').first().boundingBox()
  await page.mouse.move(circle!.x + circle!.width / 2, circle!.y + circle!.height / 2)
  await expect.poll(() => stop.evaluate(node => Number((node as SVGElement).style.getPropertyValue('--snow-reveal')))).toBeGreaterThan(.7)
  await page.mouse.move(20, 20)
  await expect.poll(() => stop.evaluate(node => Number((node as SVGElement).style.getPropertyValue('--snow-reveal')))).toBeLessThan(.05)
  const metrics = await page.evaluate(() => window.snowReview)
  const timings = metrics.durations.slice(5).sort((a, b) => a - b)
  const intervals = metrics.intervals.slice(5).sort((a, b) => a - b)
  console.log(`Snow desktop: callback p95 ${timings[Math.floor(timings.length * .95)].toFixed(2)} ms; median frame ${intervals[Math.floor(intervals.length / 2)].toFixed(2)} ms; ${metrics.lastDraws} visible particles`)
  expect(timings[Math.floor(timings.length * .95)]).toBeLessThan(25)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.getByRole('link', { name: 'Explore my work' }).click()
  await expect(page).toHaveURL(/#projects$/)
  await page.waitForTimeout(1200)
  const sleeping = await page.evaluate(() => window.snowReview.paints)
  await page.waitForTimeout(250)
  expect(await page.evaluate(() => window.snowReview.paints)).toBe(sleeping)

  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'off')
  await page.waitForTimeout(200)
  const frozen = await canvas.evaluate(node => (node as HTMLCanvasElement).toDataURL())
  const frozenPaints = await page.evaluate(() => window.snowReview.paints)
  await page.mouse.move(1000, 400)
  await page.waitForTimeout(250)
  expect(await canvas.evaluate(node => (node as HTMLCanvasElement).toDataURL())).toEqual(frozen)
  expect(await page.evaluate(() => window.snowReview.paints)).toBe(frozenPaints)

  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.waitForTimeout(750)
  const mobile = await page.evaluate(() => ({ ...window.snowReview, overflow: document.documentElement.scrollWidth - innerWidth }))
  expect(mobile.lastDraws).toBeLessThan(81)
  expect(mobile.lastDraws).toBeGreaterThan(10)
  expect(mobile.overflow).toBeLessThanOrEqual(1)
  expect(await canvas.evaluate(node => (node as HTMLCanvasElement).width)).toBeLessThanOrEqual(488)
  expect(errors).toEqual([])
})
