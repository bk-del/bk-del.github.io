import { useEffect, useRef, useState } from 'react'
import { links, navigation } from '../data/portfolio'
import { Arrow, MountainMark } from './Primitives'

export function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const header = useRef<HTMLElement>(null)
  const nav = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      header.current?.classList.toggle('header--scrolled', y > 40)
      const height = document.documentElement.scrollHeight - window.innerHeight
      header.current?.style.setProperty('--page-progress', `${height > 0 ? y / height : 0}`)
      let next = ''
      for (const item of navigation) {
        const target = document.getElementById(item.id)
        if (target && target.getBoundingClientRect().top <= window.innerHeight * 0.45) next = item.id
      }
      const nearest = navigation
        .map((item) => ({
          id: item.id,
          top: document.getElementById(item.id)?.getBoundingClientRect().top ?? Infinity,
        }))
        .filter((item) => item.top <= window.innerHeight * 0.45)
        .sort((a, b) => b.top - a.top)[0]
      setActive(nearest?.id ?? next)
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
  }, [])

  useEffect(() => {
    if (!open) return
    const priorOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    nav.current?.querySelector<HTMLAnchorElement>('a')?.focus()
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
      if (event.key === 'Tab') {
        const items = [
          toggle.current,
          ...Array.from(nav.current?.querySelectorAll<HTMLAnchorElement>('a') ?? []),
        ].filter(Boolean) as HTMLElement[]
        const first = items[0],
          last = items[items.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    const resize = () => {
      if (window.innerWidth > 900) setOpen(false)
    }
    window.addEventListener('keydown', keydown)
    window.addEventListener('resize', resize)
    return () => {
      document.body.style.overflow = priorOverflow
      window.removeEventListener('keydown', keydown)
      window.removeEventListener('resize', resize)
    }
  }, [open])

  function navigate(id: string) {
    setOpen(false)
    requestAnimationFrame(() => document.getElementById(id)?.focus({ preventScroll: true }))
  }

  return (
    <header className={`header ${open ? 'header--open' : ''}`} ref={header}>
      <a href="#top" className="brand" aria-label="Brendan Flynn, back to top" onClick={() => setOpen(false)}>
        <MountainMark />
        <span>Brendan Flynn</span>
      </a>
      <button
        ref={toggle}
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="main-navigation"
        onClick={() => setOpen(!open)}
      >
        <span>{open ? 'Close' : 'Menu'}</span>
        <span className="menu-glyph" aria-hidden="true">
          <i />
          <i />
        </span>
      </button>
      <nav
        ref={nav}
        id="main-navigation"
        aria-label="Main navigation"
        className={open ? 'nav nav--open' : 'nav'}
      >
        {navigation.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={active === item.id ? 'nav-active' : ''}
            aria-current={active === item.id ? 'location' : undefined}
            onClick={() => navigate(item.id)}
          >
            {item.label}
            {item.id === 'contact' && <Arrow />}
          </a>
        ))}
      </nav>
      <div className="header-profiles">
        <a
          href={links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn (opens in a new tab)"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M4 1h16a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3ZM6.5 4a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM5 9v10.5h3V9Zm5 0v10.5h3v-5.7c0-3 4-3.2 4 0v5.7h3v-6.3c0-5-5-5.4-7-2.9V9Z"
            />
          </svg>
        </a>
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub (opens in a new tab)"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
            <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.79-.25.79-.56v-2.2c-3.23.7-3.91-1.37-3.91-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.77 2.72 1.26 3.39.96.1-.75.4-1.26.74-1.55-2.58-.29-5.29-1.29-5.29-5.74 0-1.27.45-2.31 1.2-3.12-.12-.29-.52-1.48.12-3.08 0 0 .98-.31 3.2 1.19a11 11 0 0 1 5.82 0c2.22-1.5 3.2-1.19 3.2-1.19.64 1.6.24 2.79.12 3.08.75.81 1.2 1.85 1.2 3.12 0 4.46-2.72 5.44-5.31 5.73.42.36.79 1.07.79 2.15v3.23c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z" />
          </svg>
        </a>
      </div>
      <div className="reading-progress" aria-hidden="true" />
    </header>
  )
}
