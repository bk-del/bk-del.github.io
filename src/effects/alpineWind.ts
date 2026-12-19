export type Point = { x: number; y: number }
export type RouteNode = Point & { tx: number; ty: number; reveal: number }
type Wake = Point & {
  ax: number
  ay: number
  vx: number
  vy: number
  spin: number
  age: number
  radius: number
}
export type SnowParticle = Point & {
  vx: number
  vy: number
  size: number
  alpha: number
  phase: number
  layer: number
  reserve: boolean
  age: number
  life: number
}

// Depth changes drag, wind speed, defocus, parallax, and coupling to a wake.
export const snowLayers = [
  { speed: 0.43, response: 0.3, drag: 1.5, parallax: 2, size: 0.55, alpha: 0.19 },
  { speed: 1, response: 0.85, drag: 2.1, parallax: 7, size: 0.95, alpha: 0.32 },
  { speed: 1.8, response: 1.25, drag: 1.2, parallax: 16, size: 1.7, alpha: 0.25 },
  { speed: 1.35, response: 0.9, drag: 1.6, parallax: 5, size: 0.85, alpha: 0.23 },
]

export const clamp = (value: number, min = 0, max = 1) => Math.max(min, Math.min(max, value))

/** Bounded pools, seconds-based integration, and transient directional wakes.
 * No pointer repulsion: snow couples to injected air velocity and turn vorticity.
 * The random source is injectable so interaction can be checked against still air.
 */
export class AlpineWind {
  particles: SnowParticle[] = []
  wakes: Wake[] = []
  nodes: RouteNode[] = []
  ridge: Point[] = []
  pointer = { x: -10000, y: -10000, vx: 0, vy: 0, time: 0, active: false }
  progress = 0
  time = 0
  gust = 0
  private nextGust = 0
  private gustTarget = 0
  private lastWake = 0

  constructor(
    public width: number,
    public height: number,
    public compact: boolean,
    private random = Math.random,
  ) {
    const count = Math.round(clamp((width * height) / 6500, compact ? 38 : 95, compact ? 72 : 245))
    for (let i = 0; i < count + (compact ? 8 : 24); i++) {
      const depth = random()
      const layer = i >= count ? 3 : depth < 0.43 ? 0 : depth < 0.91 ? 1 : 2
      const config = snowLayers[layer]
      this.particles.push({
        x: random() * width,
        y: random() * height,
        vx: 32 * config.speed,
        vy: 9 * config.speed,
        layer,
        size: config.size * (0.65 + random() * 0.75),
        alpha: config.alpha * (0.65 + random() * 0.55),
        phase: random() * Math.PI * 2,
        reserve: i % 7 === 0,
        age: random() * 4,
        life: 2 + random() * 2.5,
      })
    }
  }

  move(x: number, y: number, now: number) {
    const p = this.pointer
    const elapsed = (now - p.time) / 1000
    if (!p.active || elapsed > 0.18 || elapsed <= 0) {
      Object.assign(p, { x, y, vx: 0, vy: 0, time: now, active: true })
      return
    }
    const vx = clamp((x - p.x) / Math.max(0.008, elapsed), -1400, 1400)
    const vy = clamp((y - p.y) / Math.max(0.008, elapsed), -1400, 1400)
    const speed = Math.hypot(vx, vy)
    const oldSpeed = Math.hypot(p.vx, p.vy)
    const turn = oldSpeed > 100 && speed > 100 ? (p.vx * vy - p.vy * vx) / (oldSpeed * speed) : 0
    if (now - this.lastWake >= 24 && speed > 12) {
      // Segment support leaves a wake between samples, including fast sweeps.
      if (this.wakes.length >= (this.compact ? 10 : 22)) this.wakes.shift()
      this.wakes.push({
        ax: p.x,
        ay: p.y,
        x,
        y,
        vx: vx * 0.23,
        vy: vy * 0.23,
        spin: Math.abs(turn) > 0.35 ? turn * Math.min(speed, 850) * 0.17 : 0,
        age: 0,
        radius: 72 + Math.min(speed * 0.045, 65),
      })
      this.lastWake = now
    }
    Object.assign(p, { x, y, vx, vy, time: now })
  }

  leave() {
    this.pointer.active = false
  }

  step(dt: number, progress: number) {
    dt = clamp(dt, 0, 0.04)
    this.time += dt
    const t = this.time
    this.progress += (progress - this.progress) * (1 - Math.exp(-dt * 2))
    if (t > this.nextGust) {
      this.gustTarget = this.random()
      this.nextGust = t + 2.5 + this.random() * 5
    }
    this.gust += (this.gustTarget - this.gust) * (1 - Math.exp(-dt * 0.6))
    const wind = 30 + this.gust * 19 + this.progress * 12
    for (let i = this.wakes.length - 1; i >= 0; i--) {
      const wake = this.wakes[i]
      wake.age += dt
      wake.ax += wind * dt * 0.6
      wake.x += wind * dt * 0.6
      if (wake.age > 1.65) this.wakes.splice(i, 1)
    }
    for (const node of this.nodes) {
      const proximity = this.pointer.active
        ? clamp(1 - Math.hypot(node.x - this.pointer.x, node.y - this.pointer.y) / 115)
        : 0
      node.reveal += (proximity - node.reveal) * (1 - Math.exp(-dt * 5))
    }
    for (const p of this.particles) {
      const layer = snowLayers[p.layer]
      const turbulence = Math.sin(p.y * 0.008 + t * 0.31 + p.phase)
      let vx = (wind + turbulence * 8) * layer.speed
      let vy = (8 + Math.sin(p.x * 0.005 - t * 0.43 + p.phase) * 7) * layer.speed
      if (!this.compact) vy += Math.sin(p.y * 0.013 + p.x * 0.004 + t * 0.27) * 3

      if (p.layer === 3) {
        p.age += dt
        if (p.age >= p.life && this.ridge.length > 1) {
          const index = Math.floor(this.random() * (this.ridge.length - 1))
          const a = this.ridge[index],
            b = this.ridge[index + 1],
            mix = this.random()
          p.x = a.x + (b.x - a.x) * mix
          p.y = a.y + (b.y - a.y) * mix - this.random() * 5
          p.age = 0
          p.life = 1.8 + this.random() * 2.6
          p.vx = wind * 1.2
          p.vy = -12 - this.gust * 17
        }
        // Short lift, then a leeward curl back into the prevailing flow.
        const life = p.age / p.life
        vx += Math.sin(life * Math.PI) * (14 + this.gust * 13)
        vy = -19 - this.gust * 20 + life * 42
      }

      for (const wake of this.wakes) {
        const sx = wake.x - wake.ax,
          sy = wake.y - wake.ay
        const projection = clamp(((p.x - wake.ax) * sx + (p.y - wake.ay) * sy) / (sx * sx + sy * sy || 1))
        const dx = p.x - (wake.ax + sx * projection),
          dy = p.y - (wake.ay + sy * projection)
        const distance = Math.hypot(dx, dy)
        if (distance >= wake.radius) continue
        const weight = (1 - distance / wake.radius) ** 2 * Math.exp(-wake.age * 2.8) * layer.response
        vx += (wake.vx - (dy / wake.radius) * wake.spin * 3) * weight
        vy += (wake.vy + (dx / wake.radius) * wake.spin * 3) * weight
      }
      for (const node of this.nodes) {
        if (node.reveal < 0.01) continue
        const calm = clamp(1 - Math.hypot(p.x - node.x, p.y - node.y) / 100) * node.reveal * 0.65
        vx += (node.tx * wind * layer.speed * 0.55 - vx) * calm
        vy += (node.ty * wind * layer.speed * 0.55 - vy) * calm
      }
      const drag = 1 - Math.exp(-dt * layer.drag)
      p.vx += (clamp(vx, -260, 310) - p.vx) * drag
      p.vy += (clamp(vy, -220, 220) - p.vy) * drag
      p.x += p.vx * dt
      p.y += p.vy * dt
      if (p.layer !== 3) {
        if (p.x > this.width + 30) p.x = -30
        if (p.x < -30) p.x = this.width + 30
        if (p.y > this.height + 30) p.y = -30
        if (p.y < -30) p.y = this.height + 30
      }
    }
  }
}
