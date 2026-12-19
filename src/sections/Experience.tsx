import { experience, stack } from '../data/portfolio'
import { Eyebrow } from '../components/Primitives'

export function Experience() {
  return (
    <section
      id="experience"
      className="compact-experience section-shell"
      aria-labelledby="experience-heading"
      tabIndex={-1}
    >
      <div className="compact-section-heading">
        <div>
          <Eyebrow>Professional work</Eyebrow>
          <h2 id="experience-heading">Experience</h2>
        </div>
      </div>
      <div>
        {experience.map((job) => (
          <article className={`compact-job ${job.current ? 'compact-job--current' : ''}`} key={job.company}>
            <div>
              <h3>{job.company}</h3>
              <p>{job.role}</p>
              <span>{job.dates}</span>
              {job.current && (
                <p className="job-current">
                  <span className="status-dot" /> Current role
                </p>
              )}
            </div>
            <div>
              <p>{job.description}</p>
              {job.current ? (
                <ul className="job-contributions">
                  {job.details.map((detail) => {
                    const [topic, contribution] = detail.split(' — ')
                    return (
                      <li key={topic}>
                        <strong>{topic}.</strong> {contribution}
                      </li>
                    )
                  })}
                </ul>
              ) : (
                <p className="compact-job-detail">{job.details[0]}</p>
              )}
            </div>
          </article>
        ))}
      </div>
      <section
        id="technologies"
        className="compact-skills"
        aria-labelledby="technologies-heading"
        tabIndex={-1}
      >
        <h3 id="technologies-heading">Technologies</h3>
        <div>
          {stack.map((group) => (
            <p key={group.category}>
              <strong>{group.category}</strong>
              <span>{group.items.join(' · ')}</span>
            </p>
          ))}
        </div>
      </section>
    </section>
  )
}
