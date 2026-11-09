import { links, profile } from '../data/portfolio'
import { ExternalLink } from '../components/Primitives'

export function About() {
  return <section className="compact-about section-shell" id="about" aria-labelledby="about-heading" tabIndex={-1}>
    <div><h2 id="about-heading">Robotics, perception & software.</h2><p>I’m Brendan, an Engineering Physics graduate with a Computer Science minor from the University of Alberta. I build across hardware and software—from underwater robot electrical systems to LiDAR perception at CorrectAI.</p><p className="compact-education">{profile.degree} · {profile.minor} · {profile.location}</p></div>
    <div className="compact-social"><ExternalLink href={links.github}>GitHub</ExternalLink><ExternalLink href={links.linkedin}>LinkedIn</ExternalLink></div>
  </section>
}
