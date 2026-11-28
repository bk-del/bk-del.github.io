import { asset, links } from '../data/portfolio'
import { ExternalLink, Eyebrow } from '../components/Primitives'

export function Projects() {
  return <section className="compact-projects section-shell" id="projects" aria-labelledby="projects-heading" tabIndex={-1}>
    <div className="compact-section-heading"><div><Eyebrow>Selected work</Eyebrow><h2 id="projects-heading">Robotics projects</h2></div></div>
    <div className="compact-project-grid">
      <article className="compact-project">
        <div className="compact-project-image compact-robot-gallery">
          <figure><img src={asset('kenai.webp')} width="850" height="577" loading="lazy" alt="Kenai, the blue ARVP underwater robot." /><figcaption>Kenai</figcaption></figure>
          <figure><img className="robot-upright" src={asset('koda.webp')} width="525" height="399" loading="lazy" alt="Koda, the red and black ARVP underwater robot." /><figcaption>Koda</figcaption></figure>
          <figure><img src={asset('arctos.webp')} width="808" height="610" loading="lazy" alt="Arctos, the ARVP team’s autonomous underwater vehicle, beside the water." /><figcaption>Arctos</figcaption></figure>
        </div>
        <div className="compact-project-body">
          <p className="eyebrow">ARVP · 2022–2025</p><h3>Underwater robotics system design & leadership</h3>
          <p>I designed and integrated electrical systems for autonomous underwater robots. As electrical co-lead, I helped lead a 27-member team, develop its onboarding program, and support about 15 subsystem projects.</p>
          <p className="project-result"><strong>~30 minutes → under five</strong><span>Battery swaps without opening the main hull.</span></p>
          <p className="compact-tech">System design · Team development · Electrical leadership</p>
          <a className="project-cta" href="#/projects/arvp">Explore the ARVP project <span aria-hidden="true">→</span></a>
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
          <ExternalLink className="project-cta" href={links.drone}>Capstone repository</ExternalLink>
        </div>
      </article>
    </div>
  </section>
}
