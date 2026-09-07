import { useEffect, useRef, useState } from 'react'
import { navigation } from '../data/portfolio'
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
      // Projects and experience are not ordered the same in the menu as on the page.
      const nearest = navigation.map(item => ({ id: item.id, top: document.getElementById(item.id)?.getBoundingClientRect().top ?? Infinity }))
        .filter(item => item.top <= window.innerHeight * .45).sort((a, b) => b.top - a.top)[0]
      setActive(nearest?.id ?? next)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule) }
  }, [])

  useEffect(() => {
    if (!open) return
    const priorOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    nav.current?.querySelector<HTMLAnchorElement>('a')?.focus()
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus() }
      if (event.key === 'Tab') {
        const items = [toggle.current, ...Array.from(nav.current?.querySelectorAll<HTMLAnchorElement>('a') ?? [])].filter(Boolean) as HTMLElement[]
        const first = items[0], last = items[items.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
      }
    }
    const resize = () => { if (window.innerWidth > 900) setOpen(false) }
    window.addEventListener('keydown', keydown)
    window.addEventListener('resize', resize)
    return () => { document.body.style.overflow = priorOverflow; window.removeEventListener('keydown', keydown); window.removeEventListener('resize', resize) }
  }, [open])

  function navigate(id: string) {
    setOpen(false)
    requestAnimationFrame(() => document.getElementById(id)?.focus({ preventScroll: true }))
  }

  return <header className={`header ${open ? 'header--open' : ''}`} ref={header}>
    <a href="#top" className="brand" aria-label="Brendan Flynn, back to top" onClick={() => setOpen(false)}><MountainMark /><span>Brendan Flynn<span className="brand-dot">.</span></span></a>
    <button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}><span>{open ? 'Close' : 'Menu'}</span><span className="menu-glyph" aria-hidden="true"><i /><i /></span></button>
    <nav ref={nav} id="main-navigation" aria-label="Main navigation" className={open ? 'nav nav--open' : 'nav'}>
      {navigation.map(item => <a key={item.id} href={`#${item.id}`} className={active === item.id ? 'nav-active' : ''} aria-current={active === item.id ? 'location' : undefined} onClick={() => navigate(item.id)}>{item.label}{item.id === 'contact' && <Arrow />}</a>)}
    </nav>
    <div className="reading-progress" aria-hidden="true" />
  </header>
}
