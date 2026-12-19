import { useEffect, useState } from 'react'
import { ArvpProject } from './sections/ArvpProject'
import { Header } from './components/Header'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Experience } from './sections/Experience'
import { Projects } from './sections/Projects'
import { Research } from './sections/Research'
import { UniversityProfile } from './sections/UniversityProfile'
import { Contact } from './sections/Contact'
import { useReducedMotion } from './hooks/useReducedMotion'

function Portfolio() {
  const reducedMotion = useReducedMotion()
  const [motionPreference, setMotionPreference] = useState(() => {
    try {
      return localStorage.getItem('brendan-ambient-motion') !== 'off'
    } catch {
      return true
    }
  })
  const motion = motionPreference && !reducedMotion
  useEffect(() => {
    document.documentElement.dataset.motion = motion ? 'on' : 'off'
    return () => {
      delete document.documentElement.dataset.motion
    }
  }, [motion])
  function toggleMotion() {
    setMotionPreference((previous) => {
      try {
        localStorage.setItem('brendan-ambient-motion', previous ? 'off' : 'on')
      } catch {
        /* Storage is optional. */
      }
      return !previous
    })
  }
  return (
    <>
      <a className="skip-link" href="#about">
        Skip to portfolio content
      </a>
      <Header />
      <main>
        <Hero motion={motion} />
        <About />
        <Projects />
        <Experience />
        <Research />
        <UniversityProfile />
      </main>
      <Contact motion={motion} onToggle={toggleMotion} reducedMotion={reducedMotion} />
    </>
  )
}

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash)
  const arvp = hash === '#/projects/arvp' || hash.startsWith('#/projects/arvp/')
  useEffect(() => {
    const update = () => setHash(window.location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useEffect(() => {
    const originalTitle = document.title
    if (arvp) document.title = 'ARVP — Brendan Flynn'
    return () => {
      document.title = originalTitle
    }
  }, [arvp])
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const section = arvp
        ? hash.split('/')[3]
        : hash === '#/experience/correct-ai'
          ? 'experience'
          : hash.slice(1)
      const target =
        document.getElementById(section || (arvp ? 'arvp-title' : 'top')) ??
        (arvp ? document.getElementById('arvp-title') : null)
      if (target) {
        if (target instanceof HTMLDetailsElement) target.open = true
        if (arvp && !section) window.scrollTo({ top: 0, behavior: 'instant' })
        else target.scrollIntoView({ behavior: 'instant' })
        target.focus({ preventScroll: true })
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [arvp, hash])
  return arvp ? <ArvpProject section={hash.split('/')[3]} /> : <Portfolio />
}
