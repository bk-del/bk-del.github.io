import type { MouseEvent } from 'react'
import { arvpStories } from '../data/arvpStories'
import { asset, links } from '../data/portfolio'
import { ExternalLink, Eyebrow, MountainMark } from '../components/Primitives'

const wiringPdf = `${import.meta.env.BASE_URL}assets/arvp/power-and-communication.pdf`

type Story = typeof arvpStories[number]
const storyById = (id: string) => arvpStories.find(story => story.id === id)!
const photos = {
  old: { id: 6574, height: 1427, label: '01 / Original layout', caption: 'The original electronics arrangement inside Arctos.' },
  mockup: { id: 6576, height: 944, label: '02 / Physical planning', caption: 'Cardboard mockup for working through placement and clearances.' },
  revised: { id: 6575, height: 944, label: '03 / Revised layout', caption: 'The redesigned internal electronics arrangement.' },
  opening: { id: 6580, height: 1198, label: 'Before / Open the hull', caption: 'The former battery-change procedure required opening the main enclosure.' },
  pod: { id: 6578, height: 944, label: 'After / External power interface', caption: 'Removable battery pod: routine swaps leave the main enclosure sealed.' },
  firstUse: { id: 6579, height: 944, label: 'Integration / First use', caption: 'The first time we used the external battery pods on Arctos.' },
  recovery: { id: 6577, height: 944, label: 'RoboSub 2024 / Recovery attempt', caption: 'Our team working inside Arctos after the hull flooded before finals.' },
}

function ProjectPhoto({ photo }: { photo: typeof photos[keyof typeof photos] }) {
  return <figure className="case-photo">
    <a href={`${import.meta.env.BASE_URL}assets/arvp/IMG_${photo.id}.jpeg`} target="_blank" rel="noopener noreferrer" aria-label={`${photo.caption} View original photograph in a new tab`}>
      <img src={asset(`arvp-${photo.id}-display.webp`)} width="709" height={photo.height} loading="lazy" alt={photo.caption} />
    </a>
    <figcaption><span>{photo.label}</span>{photo.caption}</figcaption>
  </figure>
}

function EngineeringDetails({ story, firstUse = false }: { story: Story; firstUse?: boolean }) {
  return <details className="engineering-details">
    <summary>Engineering details <span className="story-indicator" aria-hidden="true" /></summary>
    <div className="detail-reading">
      <div><h4>My contribution & our approach</h4><p>{story.approach}</p></div>
      <div><h4>Decisions & constraints</h4><p>{story.decisions}</p></div>
      {firstUse && <ProjectPhoto photo={photos.firstUse} />}
      <div className="story-learning"><h4>What I learned</h4><p>{story.lesson}</p></div>
    </div>
  </details>
}

// Repeated activation of the current case link still scrolls and restores focus.
function revisitCase(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  if (window.location.hash !== event.currentTarget.hash) return
  event.preventDefault()
  const target = document.getElementById(event.currentTarget.hash.split('/')[3])
  target?.scrollIntoView()
  target?.focus({ preventScroll: true })
}

export function ArvpProject() {
  const battery = storyById('battery-swaps')
  const layout = storyById('electrical-layout')
  const recovery = storyById('recovery')
  return <div className="arvp-page">
    <a className="skip-link" href="#/projects/arvp/battery-swaps" onClick={revisitCase}>Skip to engineering case studies</a>
    <header className="arvp-project-header section-shell">
      <a className="arvp-home" href="#projects"><MountainMark /><span>Brendan Flynn</span></a>
      <a className="text-link" href="#projects">← Back to projects</a>
    </header>
    <main>
      <section className="arvp-opening section-shell" aria-labelledby="arvp-title">
        <div className="arvp-opening-grid"><div>
          <Eyebrow>University of Alberta · ARVP · 2022–2025</Eyebrow>
          <h1 id="arvp-title" tabIndex={-1}>Underwater robotics<span>System design, team development & leadership.</span></h1>
          <p className="arvp-lede">I designed and integrated electrical systems for autonomous underwater robots, working across power, communication, and physical layout. As electrical co-lead, I helped lead a 27-member team and supported about 15 subsystem projects. My co-lead and I helped develop a five-phase onboarding program that prepared new members to take ownership of hardware such as the CAN breakout board.</p>
        </div><figure className="arvp-vehicle"><img src={asset('arctos.webp')} width="808" height="610" alt="Arctos, the ARVP team’s autonomous underwater vehicle, beside the water." /><figcaption>Arctos · Autonomous underwater vehicle</figcaption></figure></div>
        <dl className="arvp-facts">
          <div><dt>Battery swaps</dt><dd>≈85% faster</dd></div>
          <div><dt>With my co-lead</dt><dd>≈27 electrical members</dd></div>
          <div><dt>Development supported</dt><dd>≈15 subsystem projects</dd></div>
          <div><dt>Formal Electrical Co-Lead</dt><dd>Sep 2024–Aug 2025</dd></div>
        </dl>
        <nav className="arvp-jump-links" aria-label="ARVP case studies"><a href="#/projects/arvp/battery-swaps" onClick={revisitCase}>Battery pods</a><a href="#/projects/arvp/electrical-layout" onClick={revisitCase}>Electrical layout</a><a href="#/projects/arvp/recovery" onClick={revisitCase}>Competition recovery</a><a href="#/projects/arvp/wiring" onClick={revisitCase}>Full system design</a><a href="#/projects/arvp/supporting-work" onClick={revisitCase}>CAN & team development</a></nav>
      </section>
      <div className="arvp-case-studies section-shell">
        <article className="featured-case" id="battery-swaps" tabIndex={-1} aria-labelledby="battery-title">
          <div className="case-heading"><div><Eyebrow>01 / Power interfaces</Eyebrow><h2 id="battery-title">Battery changes without opening the hull.</h2></div><p className="case-metric"><strong>~30 min → &lt;5 min</strong><span>Approximately 85% faster swaps</span></p></div>
          <div className="case-overview"><p>Battery replacement needed two people, exposed electronics, and required another pressure test. With pool access generally twice a month, routine maintenance consumed scarce testing time.</p><p><strong>My change:</strong> I moved the battery connections outside the sealed enclosure using appropriately rated underwater connectors and removable pods. Routine swaps no longer disturbed internal wiring or required reopening and pressure-testing the main hull.</p></div>
          <div className="case-photo-grid case-photo-grid--pair"><ProjectPhoto photo={photos.opening} /><ProjectPhoto photo={photos.pod} /></div>
          <EngineeringDetails story={battery} firstUse />
        </article>
        <article className="featured-case" id="electrical-layout" tabIndex={-1} aria-labelledby="layout-title">
          <Eyebrow>02 / Electrical packaging</Eyebrow><h2 id="layout-title">Electrical layout designed for service access.</h2>
          <div className="case-overview"><p>Packed electronics, difficult wiring access, and a leaking front lid tied routine servicing to a vulnerable sealing interface.</p><p><strong>My contribution:</strong> I redesigned component placement, connector access, wire routing, and assembly order around modular servicing. Physical mockups helped work through clearances as hardware changed.</p></div>
          <div className="case-photo-grid"><ProjectPhoto photo={photos.old} /><ProjectPhoto photo={photos.mockup} /><ProjectPhoto photo={photos.revised} /></div>
          <p className="case-outcome">The arrangement evolved through repeated integration and rebuilds. Smaller leaks still needed attention; overall reliability and downtime improvements were not quantified.</p>
          <EngineeringDetails story={layout} />
        </article>
        <article className="featured-case" id="recovery" tabIndex={-1} aria-labelledby="recovery-title">
          <Eyebrow>03 / Where the priorities came from</Eyebrow><h2 id="recovery-title">Five hours to recover a flooded robot.</h2>
          <div className="recovery-overview"><ProjectPhoto photo={photos.recovery} /><div><p>At RoboSub 2024, Arctos’s legacy hull flooded before finals. I was serving as temporary Electrical Co-Lead during the recovery.</p><p>Our team recovered custom electronics, repaired and pressure-tested the hull, and prepared a replacement computer. Its larger form factor forced an improvised rebuild.</p><p className="case-outcome">We received some CAN messages but could not restore stable operation in time. We did not complete the finals run.</p><p>The experience helped shape my priorities for the following year: maintenance access, adaptable packaging, and practical component replacement.</p></div></div>
          <EngineeringDetails story={recovery} />
        </article>
        <section className="featured-case wiring-section" id="wiring" tabIndex={-1} aria-labelledby="wiring-title">
          <Eyebrow>A closer look / System design</Eyebrow><h2 id="wiring-title">How the system comes together.</h2>
          <p className="wiring-description">The full system design brings the new robot’s subsystems and their interfaces into one view, showing how they fit together across the vehicle.</p>
          <details className="engineering-details">
            <summary>Explore the full system design <span className="story-indicator" aria-hidden="true" /></summary>
            <a className="text-link wiring-link" href={wiringPdf} target="_blank" rel="noopener noreferrer">Open full size (PDF) ↗</a>
            <object className="wiring-pdf" data={wiringPdf} type="application/pdf" aria-label="New robot full system design">
              <p>View the full system design in the <a href={wiringPdf} target="_blank" rel="noopener noreferrer">PDF</a>.</p>
            </object>
          </details>
        </section>
        <section className="supporting-cases" id="supporting-work" tabIndex={-1} aria-labelledby="supporting-title">
          <Eyebrow>Further engineering work</Eyebrow><h2 id="supporting-title">CAN interfaces, team development & new platforms.</h2>
          {arvpStories.filter(story => ['can-interface', 'team-development', 'new-platforms'].includes(story.id)).map(story => <details className="engineering-story" id={story.id} tabIndex={-1} key={story.id}>
            <summary><span className="arvp-case-label"><span className="arvp-case-title">{story.title}</span><span className="arvp-case-preview">{story.preview}</span></span><span className="story-indicator" aria-hidden="true" /></summary>
            <div className="detail-reading"><div><h3>Problem</h3><p>{story.context}</p></div><div><h3>My contribution</h3><p>{story.approach}</p></div><div><h3>Decisions & constraints</h3><p>{story.decisions}</p></div><div><h3>Outcome</h3><p>{story.outcome}</p></div><div className="story-learning"><h3>What I learned</h3><p>{story.lesson}</p></div></div>
          </details>)}
        </section>
      </div>
    </main>
    <footer className="arvp-project-footer section-shell"><a className="text-link" href="#projects">← Back to selected work</a><ExternalLink href={links.arvp}>ARVP team</ExternalLink></footer>
  </div>
}
