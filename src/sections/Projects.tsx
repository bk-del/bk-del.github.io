import { asset, links } from '../data/portfolio'
import { ExternalLink, Eyebrow } from '../components/Primitives'

export function Projects() {
  return <section className="compact-projects section-shell" id="projects" aria-labelledby="projects-heading" tabIndex={-1}>
    <div className="compact-section-heading"><div><Eyebrow>Selected work</Eyebrow><h2 id="projects-heading">Robots I helped build.</h2></div></div>
    <div className="compact-project-grid">
      <article className="compact-project">
        <div className="compact-project-image"><img src={asset('arctos.webp')} width="808" height="610" loading="lazy" alt="Arctos, the ARVP team’s autonomous underwater vehicle, beside the water." /></div>
        <div className="compact-project-body">
          <p className="eyebrow">ARVP · 2022–2025</p><h3>Underwater robotics</h3>
          <p>I redesigned electrical packaging and external power interfaces, then co-led electrical development across the team’s vehicles.</p>
          <p className="project-result"><strong>~30 minutes → under five</strong><span>Battery swaps without opening the main hull.</span></p>
          <p className="compact-tech">Electrical integration · Power systems · CAN</p>
          <a className="text-link" href="#/projects/arvp">Explore the ARVP project →</a>
        </div>
      </article>
      <article className="compact-project">
        <div className="compact-project-image"><img src={asset('drone.webp')} width="832" height="547" loading="lazy" alt="Our collection drone, annotated with its onboard computing, camera, and collection hardware." /></div>
        <div className="compact-project-body">
          <p className="eyebrow">Capstone · 2024–2025 · Team project</p><h3>Vision-guided collection drone</h3>
          <p>I designed the hardware architecture, integrated Jetson and Pixhawk, and developed ROS 2 detection and target-alignment components.</p>
          <p className="project-result"><strong>Vision to robotic alignment</strong><span>Vision and manual pickup tested physically; controls demonstrated in simulation.</span></p>
          <p className="compact-project-note">End-to-end autonomous flight was not achieved.</p>
          <p className="compact-tech">Python · ROS 2 · Jetson · YOLO</p>
          <ExternalLink href={links.drone}>Capstone repository</ExternalLink>
        </div>
      </article>
    </div>
  </section>
}
