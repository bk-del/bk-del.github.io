import { experience, stack } from '../data/portfolio'
import { Eyebrow } from '../components/Primitives'

export function Experience() {
  return <section id="experience" className="compact-experience section-shell" aria-labelledby="experience-heading" tabIndex={-1}>
    <div className="compact-section-heading"><div><Eyebrow>Professional work</Eyebrow><h2 id="experience-heading">Experience</h2></div></div>
    <div>{experience.map(job => <article className={`compact-job ${job.current ? 'compact-job--current' : ''}`} key={job.company}>
      <div><h3>{job.company}</h3><p>{job.role}</p><span>{job.dates}</span>{job.current && <p className="job-current"><span className="status-dot" /> Current role</p>}</div>
      <div><p>{job.description}</p>{job.current ? <><ul className="job-contributions"><li>ROS 2 development, LiDAR geometric perception, localization, and multi-sensor integration.</li><li>Investigating timing, coordinate frames, embedded performance, and recorded measurements.</li><li>Contributing to cloud-connected robotics data infrastructure.</li></ul><p className="compact-tech">C++ · Python · ROS 2 · Linux · PCL · Eigen · Jetson · Docker · AWS</p></> : <p className="compact-job-detail">{job.details[0]}</p>}</div>
    </article>)}</div>
    <div className="compact-skills"><h3>Core tools</h3><div>{stack.slice(0, 3).map(group => <p key={group.category}><strong>{group.category}</strong><span>{group.items.join(' · ')}</span></p>)}</div></div>
  </section>
}
