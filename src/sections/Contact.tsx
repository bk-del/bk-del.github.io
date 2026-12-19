import { links, profile } from '../data/portfolio'
import { Arrow, ExternalLink, MountainMark } from '../components/Primitives'

export function Contact({
  motion,
  onToggle,
  reducedMotion,
}: {
  motion: boolean
  onToggle: () => void
  reducedMotion: boolean
}) {
  return (
    <footer id="contact" className="contact section-shell" aria-label="Contact" tabIndex={-1}>
      <div className="contact-links">
        <ExternalLink href={links.linkedin}>LinkedIn</ExternalLink>
        <ExternalLink href={links.github}>GitHub</ExternalLink>
      </div>
      <div className="footer-bottom">
        <a href="#top" className="footer-brand">
          <MountainMark />
          <span>
            Brendan Flynn
            <br />
            <span>{profile.location}</span>
          </span>
        </a>
        <p>© {new Date().getFullYear()} Brendan Flynn</p>
        <button
          className="motion-toggle"
          type="button"
          onClick={onToggle}
          aria-pressed={motion}
          disabled={reducedMotion}
          title={
            reducedMotion
              ? 'Motion follows your system’s reduced-motion preference'
              : 'Toggle ambient animation'
          }
        >
          <span className={`motion-toggle-icon ${motion ? 'is-on' : ''}`} aria-hidden="true" />
          {reducedMotion ? 'Reduced motion' : `Ambient motion ${motion ? 'on' : 'off'}`}
        </button>
        <a href="#top" className="back-to-top">
          Back to top
          <Arrow />
        </a>
      </div>
    </footer>
  )
}
