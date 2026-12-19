import { useEffect, useRef } from 'react'
import { asset } from '../data/portfolio'
import { Arrow } from '../components/Primitives'
import { AlpineSnow } from '../effects/AlpineSnow'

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
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [motion])

  return (
    <section
      id="top"
      className="hero"
      ref={section}
      aria-label="Brendan Flynn — robotics software and systems integration"
      tabIndex={-1}
    >
      <div className="hero-sticky">
        <div className="alpine-scene">
          <picture>
            <source media="(max-width: 900px)" srcSet={asset('alpine-mobile.webp')} />
            <img
              className="alpine-image"
              src={asset('alpine-hero.webp')}
              alt="A skier in a light shell, mustard pants, and navy backpack looks toward vast alpine mountains at dusk."
              fetchPriority="high"
              width="1672"
              height="941"
            />
          </picture>
        </div>
        <div className="hero-shade" aria-hidden="true" />
        <div className="atmosphere" aria-hidden="true" />
        <AlpineSnow motion={motion} progress={weatherProgress} />
        <div className="hero-copy">
          <h1>
            Brendan
            <br />
            Flynn
          </h1>
          <p className="hero-statement">
            At Correct-AI, I develop LiDAR perception software for mining haul road assessment, integrating
            RTK GNSS/INS and synchronizing sensor data on NVIDIA Jetson.
          </p>
        </div>
        <div className="hero-footer">
          <a className="scroll-cue" href="#about">
            <span className="scroll-line" aria-hidden="true" />
            Scroll to explore
            <Arrow direction="down" />
          </a>
        </div>
      </div>
    </section>
  )
}
