import { useRef } from 'react'
import type { PointerEvent } from 'react'
import { arvpRoles, asset, links, robots } from '../data/portfolio'
import { ExternalLink, Eyebrow } from '../components/Primitives'
import { ParticleField } from '../effects/ParticleField'

function RobotStudy({ robot, index, motion }: { robot: typeof robots[number]; index: number; motion: boolean }) {
  const visual = useRef<HTMLDivElement>(null)
  function move(event: PointerEvent<HTMLDivElement>) {
    if (!motion || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    visual.current?.style.setProperty('--depth-x', `${((event.clientX - rect.left) / rect.width - .5) * 8}px`)
    visual.current?.style.setProperty('--depth-y', `${((event.clientY - rect.top) / rect.height - .5) * 6}px`)
  }
  function reset() { visual.current?.style.setProperty('--depth-x', '0px'); visual.current?.style.setProperty('--depth-y', '0px') }
  return <article className={`robot-study robot-study--${robot.kind} robot-study--${index}`} aria-labelledby={`robot-${robot.name}`}>
    <div className="robot-visual" ref={visual} onPointerMove={move} onPointerLeave={reset} data-reveal>
      <div className="robot-contours" aria-hidden="true"><svg viewBox="0 0 900 640" fill="none"><ellipse cx="450" cy="380" rx="355" ry="188" /><ellipse cx="450" cy="380" rx="290" ry="150" /><ellipse cx="450" cy="380" rx="220" ry="112" /><path d="M450 84v65M450 582v38M28 380h62M812 380h62" /></svg></div>
      <span className="robot-watermark" aria-hidden="true">{robot.name}</span>
      <img className="robot-image" src={asset(robot.image)} width={index === 0 ? 850 : index === 1 ? 525 : 808} height={index === 0 ? 577 : index === 1 ? 399 : 610} loading="lazy" decoding="async" alt={robot.alt} />
      <div className="robot-caption"><span>ARVP / {robot.name}</span><span>{robot.kind === 'photo' ? 'Water launch' : 'Vehicle study'}</span></div>
    </div>
    <div className="robot-copy" data-reveal>
      <p className="eyebrow">{robot.descriptor}</p><h3 id={`robot-${robot.name}`}>{robot.name}<span>.</span></h3>
      <h4>{robot.heading}</h4><p>{robot.copy}</p>
      <ul className="system-areas" aria-label="Contribution themes">{robot.areas.map(area => <li key={area}>{area}</li>)}</ul>
    </div>
  </article>
}

export function Robotics({ motion }: { motion: boolean }) {
  return <section id="systems" className="robotics" aria-labelledby="systems-heading" tabIndex={-1}>
    <div className="waterline" aria-hidden="true"><span /><span /><span /></div>
    <ParticleField motion={motion} underwater />
    <div className="section-shell robotics-content">
      <div className="robotics-intro" data-reveal><Eyebrow>Below the surface / Autonomous systems</Eyebrow><h2 id="systems-heading" className="display-heading">Different depths.<br /><span className="muted-blue">The same systems thinking.</span></h2><div className="robotics-intro-bottom"><p>Three generations of underwater robots. Three years helping design, integrate, maintain, and lead the systems behind them.</p><span className="technical-note">Autonomous Robotic Vehicle Project<br />University of Alberta / 2022–2025</span></div></div>
      {robots.map((robot, index) => <RobotStudy key={robot.name} robot={robot} index={index} motion={motion} />)}
      <div className="arvp-record" data-reveal>
        <div className="arvp-record-intro"><Eyebrow>The work behind the vehicles</Eyebrow><h3>Engineering is<br />a team effort.</h3><p>Autonomous Robotic Vehicle Project<br /><span>October 2022 — August 2025</span></p><ExternalLink href={links.arvp}>Meet the ARVP team</ExternalLink></div>
        <div className="arvp-roles">{arvpRoles.map(role => <article key={role.title}><div><h4>{role.title}</h4><span className="technical-note">{role.dates}</span></div><p>{role.description}</p></article>)}</div>
      </div>
      <div className="competition-result" data-reveal>
        <div className="competition-label"><span className="eyebrow">A shared result</span><p>International RoboSub<br />competition</p></div>
        <div><strong>3rd</strong><span>Globally</span></div><div><strong>1st</strong><span>In North America</span></div><div><strong>34</strong><span>Competing universities</span></div>
      </div>
    </div>
  </section>
}
