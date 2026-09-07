import { disciplines, links, profile } from '../data/portfolio'
import { Arrow, ExternalLink, Eyebrow } from '../components/Primitives'

export function About() {
  return <>
    <section className="about section-shell" id="about" aria-labelledby="about-heading" tabIndex={-1}>
      <Eyebrow>Perspective</Eyebrow>
      <div className="about-grid">
        <h2 id="about-heading" className="display-heading" data-reveal>Intelligence meets<br /><span className="muted">the physical world.</span></h2>
        <div className="about-copy" data-reveal>{profile.biography.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
      </div>
      <div className="education-line" data-reveal>
        <div className="education-mark" aria-hidden="true"><svg viewBox="0 0 60 64" fill="none"><path d="M10 8h40v25c0 14-20 24-20 24S10 47 10 33V8Z" stroke="currentColor" /><path d="M20 24h20M30 14v31M20 35l10 7 10-7" stroke="currentColor" /></svg></div>
        <div><p>{profile.degree}</p><span>{profile.university} · {profile.minor}</span></div>
        <ExternalLink href={links.university}>Read my UAlberta convocation story</ExternalLink>
      </div>
    </section>
    <section className="focus section-shell" aria-labelledby="focus-heading">
      <div className="section-intro"><Eyebrow>Areas of focus</Eyebrow><h2 id="focus-heading">A systems perspective.</h2><p>Across the model, the hardware,<br className="desktop-break" /> and everything in between.</p></div>
      <div className="discipline-list">
        {disciplines.map((discipline, index) => <details className="discipline" key={discipline.title} data-reveal>
          <summary><span className="discipline-index">0{index + 1}</span><h3>{discipline.title}</h3><span className="discipline-short">{discipline.short}</span><span className="disclosure-icon" aria-hidden="true"><Arrow direction="right" /></span></summary>
          <p>{discipline.description}</p>
        </details>)}
      </div>
    </section>
  </>
}
