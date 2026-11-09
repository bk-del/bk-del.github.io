import { links, profile } from '../data/portfolio'
import { ExternalLink } from '../components/Primitives'

export function About() {
  return <section className="compact-about section-shell" id="about" aria-labelledby="about-heading" tabIndex={-1}>
    <div><h2 id="about-heading">Robotics, perception & software.</h2><p>I develop robotics perception and embedded software at Correct-AI. My background spans underwater robot electrical systems, hardware integration, and technical team leadership.</p><p className="compact-education">{profile.degree} · {profile.minor}<br />{profile.university} · {profile.location}</p></div>
    <div className="compact-social"><ExternalLink href={links.github}>GitHub</ExternalLink><ExternalLink href={links.linkedin}>LinkedIn</ExternalLink></div>
  </section>
}
