import { useEffect } from 'react'

export function useReveal(motion: boolean) {
  useEffect(() => {
    if (!motion) return
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -25px 0px' })
    elements.forEach((element) => {
      if (element.getBoundingClientRect().top > window.innerHeight) {
        element.classList.add('will-reveal')
        observer.observe(element)
      }
    })
    return () => {
      observer.disconnect()
      elements.forEach((element) => element.classList.remove('will-reveal'))
    }
  }, [motion])
}
