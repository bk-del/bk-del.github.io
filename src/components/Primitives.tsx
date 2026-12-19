import type { ReactNode } from 'react'

export function Arrow({
  direction = 'up-right',
  className = '',
}: {
  direction?: 'up-right' | 'right' | 'down'
  className?: string
}) {
  return (
    <svg
      className={`arrow arrow--${direction} ${className}`}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="M5 19 19 5M5 5h14v14" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function MountainMark() {
  return (
    <svg className="mountain-mark" width="40" height="32" viewBox="0 0 48 36" fill="none" aria-hidden="true">
      <path
        d="m2 30 16-25 10 16 7-9 11 18M12 14l6 6 5-6M28 21l7 6 4-3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ExternalLink({
  href,
  children,
  className = '',
}: {
  href: string
  children: ReactNode
  className?: string
}) {
  return (
    <a className={`text-link ${className}`} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <Arrow />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`eyebrow ${className}`}>
      <span className="eyebrow-line" aria-hidden="true" />
      {children}
    </p>
  )
}
