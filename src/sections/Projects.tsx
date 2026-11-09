import { asset, links, projects } from '../data/portfolio'
import { ExternalLink, Eyebrow } from '../components/Primitives'

export function Projects() {
  return <section className="compact-projects section-shell" id="projects" aria-labelledby="projects-heading" tabIndex={-1}>
    <div className="compact-section-heading"><div><Eyebrow>Selected work</Eyebrow><h2 id="projects-heading">Projects</h2></div><p>What I worked on, built, and learned.</p></div>
    <div className="compact-project-grid">
      <article className="compact-project">
        <div className="compact-project-image compact-project-image--robot"><img src={asset('kenai.webp')} width="850" height="577" loading="lazy" alt="Kenai autonomous underwater vehicle built by the ARVP team." /></div>
        <div className="compact-project-body"><p className="eyebrow">ARVP · 2022–2025</p><h3>Underwater robotics</h3><p>Electrical design, integration, and team leadership across three generations of autonomous underwater vehicles.</p><ul><li>Designed hot-swappable battery pods and backup power, reducing battery swap time by approximately 85%.</li><li>Led a 27-member electrical subteam and supported roughly 15 projects as Electrical Co-Lead.</li></ul><p className="compact-tech">Power systems · Electrical architecture · Sensors · Altium</p><ExternalLink href={links.arvp}>ARVP team</ExternalLink></div>
      </article>
      <article className="compact-project">
        <div className="compact-project-image"><img src={asset('drone.webp')} width="832" height="547" loading="lazy" alt="Capstone garbage collection drone with its onboard computer, camera, and collection claw annotated." /></div>
        <div className="compact-project-body"><p className="eyebrow">Engineering capstone · Team project</p><h3>Garbage collection drone</h3><p>A semi-autonomous quadcopter combining object detection, target-relative correction, and a passive collection claw.</p><ul><li>Team prototype integrated YOLOv8s, a Jetson Orin Nano, ROS 2, and Pixhawk flight control.</li><li>Vision and manual-flight pickup tested physically; control behavior demonstrated in simulation.</li></ul><p className="compact-project-note">End-to-end autonomous flight was not achieved.</p><p className="compact-tech">ROS 2 · YOLOv8 · Jetson · ArduPilot</p><ExternalLink href={links.drone}>Capstone repository</ExternalLink></div>
      </article>
      {projects.map(project => <article className="compact-project compact-project--software" key={project.title}><div className="compact-project-body"><p className="eyebrow">{project.category}</p><h3>{project.title}</h3><p>{project.description}</p><p className="compact-software-detail">{project.detail}</p><p className="compact-tech">{project.technologies.join(' · ')}</p><ExternalLink href={project.href}>{project.linkLabel}</ExternalLink></div></article>)}
    </div>
  </section>
}
