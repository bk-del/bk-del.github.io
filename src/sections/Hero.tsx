import { useEffect, useRef } from 'react'
import { asset } from '../data/portfolio'
import { Arrow } from '../components/Primitives'
import { AlpineSnow } from '../effects/AlpineSnow'

const route = 'M590 645 C653 611 712 635 764 593 S925 597 890 552 S1005 549 1030 487 S1119 464 1165 424 S1295 434 1278 380 S1387 362 1420 302 S1474 276 1505 183'
const stops = [
  { x: 764, y: 593, title: 'Ski racing', label: 'The starting line' },
  { x: 1030, y: 487, title: 'Engineering', label: 'Physics + computer science' },
  { x: 1165, y: 424, title: 'ARVP', label: 'Autonomous systems' },
  { x: 1420, y: 302, title: 'Perception', label: 'CorrectAI' },
]

export function Hero({ motion }: { motion: boolean }) {
  const section = useRef<HTMLElement>(null)
  const weatherProgress = useRef(0)
  useEffect(() => {
    const target = section.current
    if (!target) return
    let frame = 0
    function update() {
      frame = 0
      const rect = target!.getBoundingClientRect()
      if (rect.bottom < 0 || rect.top > window.innerHeight) return
      const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - window.innerHeight)))
      weatherProgress.current = motion ? progress : 0
      target!.style.setProperty('--ascent', String(motion ? progress : 0))
      target!.style.setProperty('--route-progress', String(motion ? .38 + progress * .62 : 1))
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule) }
  }, [motion])

  return <section id="top" className="hero" ref={section} aria-label="Brendan Flynn — robotics, software, machine intelligence" tabIndex={-1}>
    <div className="hero-sticky">
      <div className="alpine-scene">
        <picture>
          <source media="(max-width: 900px)" srcSet={asset('alpine-mobile.webp')} />
          <img className="alpine-image" src={asset('alpine-hero.webp')} alt="A skier in a light shell, mustard pants, and navy backpack looks toward a vast alpine mountain route at dusk." fetchPriority="high" width="1672" height="941" />
        </picture>
        <svg className="mountain-route" viewBox="0 0 1672 941" fill="none" aria-hidden="true">
          <path d={route} stroke="#b8d1de" strokeOpacity=".27" strokeWidth="1" strokeDasharray="3 8" />
          <path className="route-lit" d={route} stroke="#d2e5ea" strokeWidth="1.45" pathLength="1" />
          {stops.map((stop, i) => <g className={`route-stop route-stop-${i}`} key={stop.title}>
            <circle cx={stop.x} cy={stop.y} r="3" fill="#e1eef1" />
            <circle cx={stop.x} cy={stop.y} r="8" stroke="#d1e4eb" strokeOpacity=".35" strokeWidth=".7" />
            <path d={`M${stop.x} ${stop.y - 13}v-21`} stroke="#d1e4eb" strokeOpacity=".55" strokeWidth=".7" />
            <text x={stop.x + 12} y={stop.y - 30} fill="#eef2f5" className="route-title">{stop.title}</text>
            <text x={stop.x + 12} y={stop.y - 13} fill="#c4d2df" className="route-label">{stop.label}</text>
          </g>)}
          <g className="route-stop"><circle cx="1505" cy="183" r="3" fill="#e1eef1" /><text x="1518" y="178" fill="#e1eef1" className="route-title">Next</text></g>
        </svg>
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="atmosphere" aria-hidden="true" />
      <AlpineSnow motion={motion} progress={weatherProgress} />
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">Robotics / Software / Machine intelligence</p>
        <h1><span>Brendan</span><strong>Flynn<span className="name-period">.</span></strong></h1>
        <p className="hero-statement">Robots. Intelligence.<br />Real systems.</p>
        <p className="hero-education">Engineering Physics + Computer Science<br /><span>University of Alberta</span></p>
        <a className="hero-cta" href="#projects">Explore my work <Arrow direction="right" /></a>
      </div>
      <div className="hero-side-note" aria-hidden="true">A sense of direction.<br />An interest in what’s next.</div>
      <div className="hero-footer">
        <a className="scroll-cue" href="#about"><span className="scroll-line" aria-hidden="true" />Scroll to explore<Arrow direction="down" /></a>
        <p className="hero-current"><span className="status-dot" />Currently building perception software<span>CorrectAI · Edmonton, AB</span></p>
        <span className="hero-field-note">Field notes / 2026</span>
      </div>
    </div>
  </section>
}
