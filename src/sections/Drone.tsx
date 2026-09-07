import { useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { asset, links, mission } from '../data/portfolio'
import { Arrow, ExternalLink, Eyebrow } from '../components/Primitives'

export function Drone() {
  const [selected, setSelected] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const id = useId()
  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % mission.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + mission.length) % mission.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = mission.length - 1
    else return
    event.preventDefault(); setSelected(next); tabs.current[next]?.focus()
  }
  return <section className="drone section-shell" aria-labelledby="drone-heading">
    <div className="drone-heading" data-reveal><Eyebrow>Engineering capstone / Aerial robotics</Eyebrow><h2 id="drone-heading" className="display-heading">A practical mission.<br /><span className="muted">A complex system.</span></h2></div>
    <div className="drone-main">
      <div className="drone-visual" data-reveal><div className="image-topline"><span>System overview</span><span>01 / Integrated prototype</span></div><img src={asset('drone.webp')} alt="The actual capstone quadcopter, annotated with its Jetson computer, rangefinder, camera, stabilizers, mount, and passive mantis claw." width="832" height="547" loading="lazy" decoding="async" /><div className="image-bottomline"><span>Onboard perception + flight control + passive collection</span><span aria-hidden="true">↗</span></div></div>
      <div className="drone-copy" data-reveal><p className="eyebrow">Semi-autonomous</p><h3>Garbage collection<br />drone.</h3><p>An engineering capstone designed to assist waste cleanup in locations too dangerous or inaccessible for people.</p><p>Our quadcopter connected onboard object detection, target-relative correction, mission planning, and a passive mechanical mantis claw.</p><dl className="hardware-list"><div><dt>Compute</dt><dd>NVIDIA Jetson Orin Nano</dd></div><div><dt>Flight</dt><dd>Holybro Pixhawk / ArduPilot</dd></div><div><dt>Perception</dt><dd>YOLOv8s / USB camera / VL53L1X</dd></div><div><dt>Integration</dt><dd>ROS 2 Humble</dd></div></dl><ExternalLink href={links.drone}>Explore the capstone repository</ExternalLink></div>
    </div>
    <div className="mission" data-reveal>
      <div className="mission-heading"><h3>From detection to collection.</h3><p>Select a stage to explore the mission.</p></div>
      <div role="tablist" aria-label="Drone mission pipeline" className="mission-tabs">{mission.map((stage, index) => <button key={stage.title} ref={element => { tabs.current[index] = element }} role="tab" id={`${id}-tab-${index}`} aria-selected={selected === index} aria-controls={`${id}-panel-${index}`} tabIndex={selected === index ? 0 : -1} onKeyDown={event => onKeyDown(event, index)} onClick={() => setSelected(index)} className={selected === index ? 'mission-tab active' : 'mission-tab'}><span className="technical-note">0{index + 1}</span><span>{stage.title}</span>{index < mission.length - 1 && <Arrow direction="right" />}</button>)}</div>
      {mission.map((stage, index) => <div key={stage.title} role="tabpanel" id={`${id}-panel-${index}`} aria-labelledby={`${id}-tab-${index}`} hidden={selected !== index} tabIndex={0} className="mission-panel"><div><span className="stage-status"><span />{stage.status}</span><p>{stage.detail}</p></div><span className="technical-note">{stage.hardware}</span></div>)}
    </div>
    <div className="drone-results" data-reveal><div><strong>99<span>%</span></strong><p>Class accuracy</p><span>Repository-reported vision result</span></div><div><strong>|0.01|</strong><p>x/y correction tolerance</p><span>Validated against a physical ground grid</span></div><div><strong>7<span>+ min</span></strong><p>Flight time per battery</p><span>At least one manual-flight pickup per battery</span></div></div>
    <p className="results-note">Prototype scope: vision and manual-flight pickup were tested physically; control behavior was demonstrated in simulation. Fully autonomous end-to-end flight was not achieved.</p>
  </section>
}
