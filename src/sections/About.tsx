import { links } from '../data/portfolio'
import { ExternalLink } from '../components/Primitives'

export function About() {
  return <section className="compact-about section-shell" id="about" aria-labelledby="about-heading" tabIndex={-1}>
    <div>
      <h2 id="about-heading">About me</h2>
      <p>I develop robotics perception and embedded software at Correct-AI. At the University of Alberta’s Autonomous Robotic Vehicle Project (ARVP), I designed and integrated underwater robot systems, helped train new engineers, and co-led the electrical team.</p>
      <p>Outside engineering, competitive sports were a big part of my life growing up. I raced alpine skiing at the FIS level with Grouse Mountain and the Vancouver Ski Team, and I also competed in road cycling. I still try to get out skiing or riding my road or mountain bike whenever I have the chance.</p>
    </div>
    <div className="compact-social"><ExternalLink href={links.github}>GitHub</ExternalLink><ExternalLink href={links.linkedin}>LinkedIn</ExternalLink></div>
  </section>
}
