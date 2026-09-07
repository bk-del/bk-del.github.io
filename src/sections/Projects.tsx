import { links, projects, stack } from '../data/portfolio'
import { ExternalLink, Eyebrow } from '../components/Primitives'

function ProjectGraphic({ kind }: { kind: string }) {
  return <div className={`project-graphic project-graphic--${kind}`} aria-hidden="true">
    {kind === 'features' ? <svg viewBox="0 0 560 230" fill="none"><defs><linearGradient id="feature-line"><stop stopColor="#acc5ce" stopOpacity=".2" /><stop offset="1" stopColor="#acc5ce" /></linearGradient></defs>{Array.from({ length: 9 }, (_, i) => <g key={i}><path d={`M36 ${30 + i * 21}H135C210 ${30 + i * 21} 207 115 280 115S370 ${45 + i * 17} 442 ${45 + i * 17}H524`} stroke="url(#feature-line)" strokeWidth={i === 4 ? 1.5 : .7} opacity={i % 3 === 0 ? .85 : .36} /><circle cx="36" cy={30 + i * 21} r="2" fill="#92adb9" /><circle cx="524" cy={45 + i * 17} r="2" fill="#bcd6de" /></g>)}<rect x="249" y="86" width="62" height="58" fill="#0f1922" stroke="#6c8997" strokeWidth=".6" /><path d="M267 105h26M267 115h20M267 125h12" stroke="#abc4ce" /></svg> : <svg viewBox="0 0 560 230" fill="none"><path d="M30 75h130c75 0 65 45 135 45h230M30 165h130c75 0 65-45 135-45" stroke="#6c8997" strokeWidth="1" />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${35 + i * 9} ${60 - Math.sin(i) * 12}v${10 + Math.abs(Math.cos(i)) * 18}`} stroke="#aec8d0" strokeWidth="2" />)}{Array.from({ length: 5 }, (_, i) => <path key={i} d={`M35 ${148 + i * 7}h${65 + Math.sin(i) * 30}`} stroke="#768e9c" strokeWidth="2" />)}<circle cx="293" cy="120" r="24" fill="#0f1922" stroke="#6c8997" /><path d="m283 120 7 7 14-14" stroke="#b3ccd5" />{Array.from({ length: 5 }, (_, i) => <g key={i}><rect x={371 + i * 30} y="98" width="20" height="44" stroke="#809ca9" strokeWidth=".6" /><path d={`M${375 + i * 30} 105h12m-12 8h12m-12 8h12m-12 8h12`} stroke="#809ca9" strokeWidth=".6" /></g>)}</svg>}
    <div className="graphic-caption"><span>{kind === 'features' ? 'Candidate features' : 'Market data + language'}</span><span>{kind === 'features' ? 'Review → selection' : 'Aligned feature-label pairs'}</span></div>
  </div>
}

export function Projects() {
  return <>
    <section className="projects section-shell" id="projects" aria-labelledby="projects-heading" tabIndex={-1}>
      <div className="project-heading" data-reveal><div><Eyebrow>Software / Machine intelligence</Eyebrow><h2 id="projects-heading" className="display-heading">Working with<br /><span className="muted">information.</span></h2></div><ExternalLink href={links.github}>All work on GitHub</ExternalLink></div>
      <div className="project-grid">{projects.map(project => <article className="software-project" key={project.title} data-reveal><ProjectGraphic kind={project.visual} /><p className="eyebrow">{project.category}</p><h3>{project.title}</h3><p>{project.description}</p><p className="project-detail">{project.detail}</p><p className="project-tech technical-note">{project.technologies.join(' / ')}</p><ExternalLink href={project.href}>{project.linkLabel}</ExternalLink></article>)}</div>
    </section>
    <section className="stack section-shell" aria-labelledby="stack-heading"><div data-reveal><Eyebrow>Tools of the work</Eyebrow><h2 id="stack-heading">A considered toolkit.</h2></div><div className="stack-list">{stack.map(group => <div className="stack-row" key={group.category} data-reveal><h3>{group.category}</h3><p>{group.items.map(item => <span key={item}>{item}</span>)}</p></div>)}</div></section>
  </>
}
