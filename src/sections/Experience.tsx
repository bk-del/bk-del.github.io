import { experience } from '../data/portfolio'
import { Eyebrow } from '../components/Primitives'

export function Experience() {
  return <section id="experience" className="experience section-shell" aria-labelledby="experience-heading" tabIndex={-1}>
    <div className="experience-intro" data-reveal><Eyebrow>Professional experience</Eyebrow><h2 id="experience-heading" className="display-heading">Built in practice.</h2><p>From regulated manufacturing to robotics<br className="desktop-break" /> and professional perception software.</p></div>
    <div className="experience-list">{experience.map(job => <article className={`experience-row ${job.current ? 'experience-row--current' : ''}`} key={job.company} data-reveal>
      <div className="experience-meta"><p className="technical-note">{job.current && <span className="status-dot" />}{job.dates}</p><h3>{job.company}</h3><p>{job.role}</p><span>{job.location}</span>{job.current && <span className="current-label">Current role</span>}</div>
      <div className="experience-detail"><h4>{job.summary}</h4><p>{job.description}</p><ul>{job.details.map(detail => <li key={detail}>{detail}</li>)}</ul><p className="experience-tech technical-note">{job.technologies}</p></div>
    </article>)}</div>
  </section>
}
