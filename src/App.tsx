import { useEffect, useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Robotics } from './sections/Robotics'
import { Drone } from './sections/Drone'
import { Experience } from './sections/Experience'
import { Projects } from './sections/Projects'
import { Beyond } from './sections/Beyond'
import { Contact } from './sections/Contact'
import { useReducedMotion } from './hooks/useReducedMotion'
import { useReveal } from './hooks/useReveal'

export default function App() {
  const reducedMotion = useReducedMotion()
  const [motionPreference, setMotionPreference] = useState(() => {
    try { return localStorage.getItem('brendan-ambient-motion') !== 'off' } catch { return true }
  })
  const motion = motionPreference && !reducedMotion
  useReveal(motion)
  useEffect(() => {
    document.documentElement.dataset.motion = motion ? 'on' : 'off'
    return () => { delete document.documentElement.dataset.motion }
  }, [motion])
  function toggleMotion() {
    setMotionPreference(previous => {
      try { localStorage.setItem('brendan-ambient-motion', previous ? 'off' : 'on') } catch { /* Storage is optional. */ }
      return !previous
    })
  }
  return <>
    <a className="skip-link" href="#about">Skip to portfolio content</a>
    <Header />
    <main><Hero motion={motion} /><About /><Robotics motion={motion} /><Drone /><Experience /><Projects /><Beyond /></main>
    <Contact motion={motion} onToggle={toggleMotion} reducedMotion={reducedMotion} />
  </>
}
