import { asset, links } from '../data/portfolio'
import { ExternalLink, Eyebrow } from '../components/Primitives'

export function Projects() {
  return (
    <section
      className="compact-projects section-shell"
      id="projects"
      aria-labelledby="projects-heading"
      tabIndex={-1}
    >
      <div className="compact-section-heading">
        <div>
          <Eyebrow>Selected work</Eyebrow>
          <h2 id="projects-heading">Robotics projects</h2>
        </div>
      </div>
      <div className="compact-project-grid">
        <article className="compact-project">
          <div className="compact-project-image compact-robot-gallery">
            <figure>
              <img
                src={asset('kenai.webp')}
                width="850"
                height="577"
                loading="lazy"
                alt="Kenai, the blue ARVP underwater robot."
              />
              <figcaption>Kenai</figcaption>
            </figure>
            <figure>
              <img
                className="robot-upright"
                src={asset('koda.webp')}
                width="525"
                height="399"
                loading="lazy"
                alt="Koda, the red and black ARVP underwater robot."
              />
              <figcaption>Koda</figcaption>
            </figure>
            <figure>
              <img
                src={asset('arctos.webp')}
                width="808"
                height="610"
                loading="lazy"
                alt="Arctos, the ARVP team’s autonomous underwater vehicle, beside the water."
              />
              <figcaption>Arctos</figcaption>
            </figure>
          </div>
          <div className="compact-project-body">
            <p className="eyebrow">ARVP · 2022–2025</p>
            <h3>Designing electrical systems for three underwater robots</h3>
            <p>
              I helped coordinate 15 subsystem projects and train new members to design circuit boards. We
              took both new AUVs to competition while keeping Arctos in service.
            </p>
            <div className="story-links">
              <a href="#/projects/arvp/new-platforms">Balancing two new builds with repairs to Arctos</a>
              <a href="#/projects/arvp/battery-swaps">Battery swaps in under 5 minutes, down from about 30</a>
              <a href="#/projects/arvp/team-development">
                How new members went from training to designing boards
              </a>
            </div>
            <a className="project-cta" href="#/projects/arvp">
              Explore my time at ARVP <span aria-hidden="true">→</span>
            </a>
          </div>
        </article>
        <article className="compact-project">
          <div className="compact-project-image">
            <img
              src={asset('drone.webp')}
              width="832"
              height="547"
              loading="lazy"
              alt="Our collection drone, annotated with its onboard computing, camera, and collection hardware."
            />
          </div>
          <div className="compact-project-body">
            <p className="eyebrow">Capstone · 2024–2025 · Team project</p>
            <h3>Semi-autonomous garbage collection drone</h3>
            <p>
              My part of the project was getting the drone to detect and line up with a target. I designed the
              hardware architecture, connected the Jetson computer to the Pixhawk flight controller, and wrote
              the detection and alignment software in ROS 2.
            </p>
            <p className="project-result">
              We tested vision and manual pickup on the prototype and demonstrated flight controls in
              simulation.
            </p>
            <ExternalLink className="project-cta" href={links.drone}>
              Capstone repository
            </ExternalLink>
          </div>
        </article>
      </div>
    </section>
  )
}
