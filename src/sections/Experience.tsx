import { experience, stack } from '../data/portfolio'
import { Eyebrow } from '../components/Primitives'

export function Experience() {
  return <section id="experience" className="compact-experience section-shell" aria-labelledby="experience-heading" tabIndex={-1}>
    <div className="compact-section-heading"><div><Eyebrow>Professional work</Eyebrow><h2 id="experience-heading">Experience</h2></div></div>
    <div>{experience.map(job => <article className="compact-job" key={job.company}><div><h3>{job.company}</h3><p>{job.role}</p><span>{job.dates}</span></div><div><p>{job.description}</p><p className="compact-job-detail">{job.company === 'ATS Corporation' ? job.details[0] : job.company === 'CorrectAI' ? 'Point-cloud processing, segmentation, and replay-based validation with C++ and ROS 2.' : job.details[0]}</p></div></article>)}</div>
    <div className="compact-skills"><h3>Technical toolkit</h3><div>{stack.map(group => <p key={group.category}><strong>{group.category}</strong><span>{group.items.join(' · ')}</span></p>)}</div></div>
  </section>
}
