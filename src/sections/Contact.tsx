import { links, localOrExternal, profile } from '../data/portfolio'
import { Arrow, ExternalLink, Eyebrow, MountainMark } from '../components/Primitives'

export function Contact({ motion, onToggle, reducedMotion }: { motion: boolean; onToggle: () => void; reducedMotion: boolean }) {
  return <footer id="contact" className="contact section-shell" aria-labelledby="contact-heading" tabIndex={-1}>
    <div className="contact-main" data-reveal><div><Eyebrow>The next conversation</Eyebrow><h2 id="contact-heading" className="display-heading">Let’s connect<span>.</span></h2><p>Find me on LinkedIn or explore my code on GitHub.</p></div><a className="contact-arrow" href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Connect with Brendan on LinkedIn (opens in a new tab)"><Arrow /></a></div>
    <div className="contact-links"><ExternalLink href={links.linkedin}>LinkedIn</ExternalLink><ExternalLink href={links.github}>GitHub</ExternalLink><ExternalLink href={links.university}>UAlberta profile</ExternalLink><ExternalLink href={links.arvp}>ARVP</ExternalLink>{links.email && <a className="text-link" href={`mailto:${links.email}`}>Email<Arrow /></a>}{links.resume && <ExternalLink href={localOrExternal(links.resume)}>Résumé</ExternalLink>}</div>
    <div className="footer-bottom"><a href="#top" className="footer-brand"><MountainMark /><span>Brendan Flynn<br /><span>{profile.location}</span></span></a><p>© {new Date().getFullYear()} Brendan Flynn</p><button className="motion-toggle" type="button" onClick={onToggle} aria-pressed={motion} disabled={reducedMotion} title={reducedMotion ? 'Motion follows your system’s reduced-motion preference' : 'Toggle ambient animation'}><span className={`motion-toggle-icon ${motion ? 'is-on' : ''}`} aria-hidden="true" />{reducedMotion ? 'Reduced motion' : `Ambient motion ${motion ? 'on' : 'off'}`}</button><a href="#top" className="back-to-top">Back to top<Arrow /></a></div>
  </footer>
}
