import type { MouseEvent } from 'react'
import { arvpStories } from '../data/arvpStories'
import { asset, links } from '../data/portfolio'
import { ExternalLink, Eyebrow, MountainMark } from '../components/Primitives'

const arvpAsset = (filename: string) => `${import.meta.env.BASE_URL}assets/arvp/${filename}`
const wiringPdf = arvpAsset('power-and-communication.pdf')

type Story = (typeof arvpStories)[number]
const storyById = (id: string) => arvpStories.find((story) => story.id === id)!
const onboarding = {
  src: arvpAsset('onboarding.png'),
  width: 918,
  height: 640,
  label: 'Electrical onboarding',
  caption:
    'The onboarding guide introduces Altium Designer, electronics fundamentals, and the first steps for new members.',
}
const canDaisyChain = {
  src: arvpAsset('can_bus_daisy_chain.webp'),
  width: 2556,
  height: 1179,
  label: 'CAN bus daisy chain',
  caption: 'Electronic speed controllers connected in a daisy chain.',
}
const canStub = {
  src: arvpAsset('canbus_stub.webp'),
  width: 590,
  height: 1280,
  label: 'CAN bus stub',
  caption: 'A close-up of the CAN bus stub wiring at the electronic speed controllers.',
}
const wiringPreview = {
  src: asset('arvp-wiring-preview.webp'),
  width: 900,
  height: 582,
  label: 'Power and communication',
  caption: 'The first sheet of the vehicle-wide wiring diagram.',
}
const photos = {
  old: {
    id: 6574,
    height: 1427,
    label: '01 / Original layout',
    caption: 'The original electronics arrangement inside Arctos.',
  },
  mockup: {
    id: 6576,
    height: 944,
    label: '02 / Physical planning',
    caption: 'Cardboard mockup for working through placement and clearances.',
  },
  revised: {
    id: 6575,
    height: 944,
    label: '03 / Revised layout',
    caption: 'The redesigned internal electronics arrangement.',
  },
  opening: {
    id: 6580,
    height: 1198,
    label: 'Before / Open the hull',
    caption: 'The former battery-change procedure required opening the main enclosure.',
  },
  pod: {
    id: 6578,
    height: 944,
    label: 'After / External power interface',
    caption: 'A removable battery pod mounted outside the main enclosure.',
  },
  firstUse: {
    id: 6579,
    height: 944,
    label: 'Integration / First use',
    caption: 'The first time we used the external battery pods on Arctos.',
  },
  recovery: {
    id: 6577,
    height: 944,
    label: 'RoboSub 2024 / Recovery attempt',
    caption: 'The team working inside Arctos during the recovery attempt.',
  },
}

type ProjectImage = (typeof photos)[keyof typeof photos] | typeof onboarding

function projectImageProps(photo: ProjectImage) {
  const src = 'src' in photo ? photo.src : asset(`arvp-${photo.id}-display.webp`)
  return { src, width: 'width' in photo ? photo.width : 709, height: photo.height, alt: photo.caption }
}

function ProjectPhoto({ photo }: { photo: ProjectImage }) {
  const original = 'src' in photo ? photo.src : arvpAsset(`IMG_${photo.id}.jpeg`)
  return (
    <figure className="case-photo">
      <a
        href={original}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${photo.caption} View original image in a new tab`}
      >
        <img {...projectImageProps(photo)} loading="lazy" />
      </a>
      <figcaption>
        <span>{photo.label}</span>
        {photo.caption}
      </figcaption>
    </figure>
  )
}

function EngineeringDetails({ story }: { story: Story }) {
  return (
    <section className="engineering-details" aria-label="Engineering details">
      <div className="detail-reading">
        <div>
          <h3>My contribution</h3>
          <p>{story.approach}</p>
        </div>
        <div>
          <h3>Decisions and constraints</h3>
          <p>{story.decisions}</p>
        </div>
        <div>
          <h3>Outcome</h3>
          <p>{story.outcome}</p>
        </div>
        {story.lesson && (
          <div className="story-learning">
            <h3>What I learned</h3>
            <p>{story.lesson}</p>
          </div>
        )}
      </div>
    </section>
  )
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

const overviewPath = '#/projects/arvp'
const scorecards = [
  {
    id: 'battery-swaps',
    photo: photos.pod,
    title: 'Battery system redesign',
    highlight: '~30 min → under 5 min',
    summary: 'Moved battery swaps outside the sealed hull.',
  },
  {
    id: 'team-development',
    photo: onboarding,
    title: 'Team development',
    highlight: 'Five-phase onboarding',
    summary: 'Helped new members take responsibility for subsystem designs.',
  },
  {
    id: 'electrical-layout',
    photo: photos.revised,
    title: 'Electronics layout',
    highlight: 'Built around maintenance',
    summary: 'Reworked component placement, wiring routes, and connector access.',
  },
  {
    id: 'can-interface',
    photo: canDaisyChain,
    title: 'CAN bus breakout',
    highlight: 'Serviceable propulsion wiring',
    summary: 'Proposed the board and set requirements for newer members to design it.',
  },
  {
    id: 'wiring',
    photo: wiringPreview,
    title: 'Proposed vehicle wiring',
    highlight: 'Power and communications',
    summary: 'The schematic I created for ARVP’s proposed vehicle.',
  },
  {
    id: 'new-platforms',
    title: 'Building two new AUVs',
    highlight: 'Keeping Arctos running',
    summary: 'Coordinated electrical priorities while Arctos stayed in service.',
  },
  {
    id: 'recovery',
    photo: photos.recovery,
    title: 'Competition recovery',
    highlight: 'Five hours before finals',
    summary: 'Helped lead the response when Arctos flooded at RoboSub.',
  },
]

export function ArvpProject({ section }: { section?: string }) {
  const selected = scorecards.find((card) => card.id === section)
  const supporting = arvpStories.filter(
    (story) =>
      ['can-interface', 'team-development', 'new-platforms'].includes(story.id) &&
      (section === 'supporting-work' || selected?.id === story.id),
  )
  const overview = !selected && section !== 'supporting-work'
  const battery = storyById('battery-swaps')
  const layout = storyById('electrical-layout')
  const recovery = storyById('recovery')
  return (
    <div className="arvp-page">
      <a
        className="skip-link"
        href={overview ? '#arvp-scorecards' : window.location.hash}
        onClick={
          overview
            ? (event) => {
                event.preventDefault()
                document.getElementById('arvp-scorecards')?.focus()
              }
            : revisitCase
        }
      >
        {overview ? 'Skip to ARVP scorecards' : 'Skip to case study'}
      </a>
      <header className="arvp-project-header section-shell">
        <a className="arvp-home" href="#projects">
          <MountainMark />
          <span>Brendan Flynn</span>
        </a>
        <a className="text-link" href={overview ? '#projects' : overviewPath}>
          {overview ? '← Back to projects' : '← Back to ARVP overview'}
        </a>
      </header>
      <main>
        {overview ? (
          <section className="arvp-opening section-shell" aria-labelledby="arvp-title">
            <div className="arvp-opening-grid">
              <div>
                <Eyebrow>University of Alberta · ARVP · 2022–2025</Eyebrow>
                <h1 id="arvp-title" tabIndex={-1}>
                  Three years in underwater robotics
                </h1>
                <p className="arvp-lede">
                  As electrical co-lead, I helped build a 27-person team and coordinate 15 subsystem projects.
                  In one year, we brought two new autonomous underwater vehicles to competition while keeping
                  Arctos in service. Two earlier competitions shaped how we designed the electrical system.
                </p>
                <p className="arvp-lede">
                  <strong>RoboSub 2023.</strong> During our semifinal run, worn Anderson connectors slipped
                  apart. The electronic speed controllers (ESCs) dropped out, taking four motors offline. We
                  went on to finish third.
                </p>
                <p className="arvp-lede">
                  <strong>RoboSub 2024.</strong> We reached the finals with our highest semifinal score yet.
                  Arctos’s hull failed during our last practice run. Litres of water flooded the electronics
                  compartment, destroying our onboard computer and other electronics. Over the next five
                  hours, we installed backup electronics and reworked the layout to fit a larger replacement
                  Jetson. We worked until the last second and came close, but we couldn’t get Arctos back in
                  the water.
                </p>
                <p className="arvp-lede">
                  <strong>The redesign.</strong> We built on our existing electrical platform with two goals
                  in mind. We wanted to address every known point of failure and be ready to get back in the
                  water between runs. We presented our proposed designs to ARVP alumni during preliminary
                  design reviews (PDRs) to get their feedback.
                </p>
                <p className="arvp-lede">
                  We reworked cable routing and connector access, added leak detection and shutdown
                  protection, and kept a complete backup system ready to swap in at any moment.
                </p>
              </div>
              <figure className="arvp-vehicle">
                <img
                  src={asset('arctos.webp')}
                  width="808"
                  height="610"
                  alt="Arctos, the ARVP team’s autonomous underwater vehicle, beside the water."
                />
                <figcaption>Arctos · Autonomous underwater vehicle</figcaption>
              </figure>
            </div>
            <nav
              id="arvp-scorecards"
              className="arvp-scorecards"
              aria-label="Explore ARVP case studies"
              tabIndex={-1}
            >
              {scorecards.map((card) => (
                <a className="arvp-scorecard" key={card.id} href={`${overviewPath}/${card.id}`}>
                  {'photo' in card && card.photo && (
                    <img
                      className={
                        card.id === 'wiring'
                          ? 'arvp-scorecard-photo arvp-scorecard-photo--diagram'
                          : 'arvp-scorecard-photo'
                      }
                      {...projectImageProps(card.photo)}
                      loading="lazy"
                    />
                  )}
                  <h2>{card.title}</h2>
                  <strong>{card.highlight}</strong>
                  <p>{card.summary}</p>
                  <span aria-hidden="true">→</span>
                </a>
              ))}
            </nav>
          </section>
        ) : (
          <div className="arvp-case-studies section-shell">
            {selected?.id === 'battery-swaps' && (
              <article
                className="featured-case"
                id="battery-swaps"
                tabIndex={-1}
                aria-labelledby="battery-title"
              >
                <div className="case-heading">
                  <div>
                    <Eyebrow>Power interfaces</Eyebrow>
                    <h2 id="battery-title">{battery.title}</h2>
                  </div>
                  <p className="case-metric">
                    <strong>~30 min → &lt;5 min</strong>
                    <span>Battery swap time</span>
                  </p>
                </div>
                <div className="case-overview">
                  <p>{battery.context}</p>
                </div>
                <div className="case-photo-grid">
                  <ProjectPhoto photo={photos.opening} />
                  <ProjectPhoto photo={photos.pod} />
                  <ProjectPhoto photo={photos.firstUse} />
                </div>
                <EngineeringDetails story={battery} />
              </article>
            )}
            {selected?.id === 'electrical-layout' && (
              <article
                className="featured-case"
                id="electrical-layout"
                tabIndex={-1}
                aria-labelledby="layout-title"
              >
                <Eyebrow>Electrical packaging</Eyebrow>
                <h2 id="layout-title">{layout.title}</h2>
                <div className="case-overview">
                  <p>{layout.context}</p>
                </div>
                <div className="case-photo-grid">
                  <ProjectPhoto photo={photos.old} />
                  <ProjectPhoto photo={photos.mockup} />
                  <ProjectPhoto photo={photos.revised} />
                </div>
                <EngineeringDetails story={layout} />
              </article>
            )}
            {selected?.id === 'recovery' && (
              <article className="featured-case" id="recovery" tabIndex={-1} aria-labelledby="recovery-title">
                <Eyebrow>RoboSub 2024</Eyebrow>
                <h2 id="recovery-title">{recovery.title}</h2>
                <div className="recovery-overview">
                  <ProjectPhoto photo={photos.recovery} />
                  <p>{recovery.context}</p>
                </div>
                <EngineeringDetails story={recovery} />
              </article>
            )}
            {selected?.id === 'wiring' && (
              <section
                className="featured-case wiring-section"
                id="wiring"
                tabIndex={-1}
                aria-labelledby="wiring-title"
              >
                <Eyebrow>A closer look / System design</Eyebrow>
                <h2 id="wiring-title">Proposed vehicle wiring</h2>
                <p className="wiring-description">
                  I created this schematic to show how power and communications would connect the subsystems
                  on ARVP’s proposed vehicle.
                </p>
                <div className="wiring-document">
                  <a
                    className="text-link wiring-link"
                    href={wiringPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open full size (PDF) ↗
                  </a>
                  <object
                    className="wiring-pdf"
                    data={wiringPdf}
                    type="application/pdf"
                    aria-label="Proposed ARVP vehicle wiring schematic"
                  >
                    <p>
                      View the proposed wiring schematic in the{' '}
                      <a href={wiringPdf} target="_blank" rel="noopener noreferrer">
                        PDF
                      </a>
                      .
                    </p>
                  </object>
                </div>
              </section>
            )}
            {supporting.length > 0 && (
              <section
                className="supporting-cases"
                id="supporting-work"
                tabIndex={-1}
                aria-labelledby="supporting-title"
              >
                <h2 id="supporting-title">{selected?.title ?? 'Supporting engineering work'}</h2>
                {supporting.map((story) => (
                  <article className="engineering-story" id={story.id} tabIndex={-1} key={story.id}>
                    <h3 className="arvp-case-title">{story.title}</h3>
                    {story.id === 'team-development' && <ProjectPhoto photo={onboarding} />}
                    {story.id === 'can-interface' && (
                      <div className="case-photo-grid case-photo-grid--pair">
                        <ProjectPhoto photo={canDaisyChain} />
                        <ProjectPhoto photo={canStub} />
                      </div>
                    )}
                    <div className="detail-reading">
                      <div>
                        <h4>Context</h4>
                        <p>{story.context}</p>
                      </div>
                      <div>
                        <h4>My contribution</h4>
                        <p>{story.approach}</p>
                      </div>
                      <div>
                        <h4>Decisions and constraints</h4>
                        <p>{story.decisions}</p>
                      </div>
                      <div>
                        <h4>Outcome</h4>
                        <p>{story.outcome}</p>
                      </div>
                      {story.lesson && (
                        <div className="story-learning">
                          <h4>What I learned</h4>
                          <p>{story.lesson}</p>
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </section>
            )}
          </div>
        )}
      </main>
      <footer className="arvp-project-footer section-shell">
        <a className="text-link" href={overview ? '#projects' : overviewPath}>
          {overview ? '← Back to selected work' : '← Back to ARVP overview'}
        </a>
        <ExternalLink href={links.arvp}>ARVP team</ExternalLink>
      </footer>
    </div>
  )
}
