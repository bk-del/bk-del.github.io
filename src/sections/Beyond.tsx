import { asset, beyond } from '../data/portfolio'
import { Eyebrow } from '../components/Primitives'

export function Beyond() {
  return <section id="beyond" className="beyond" aria-labelledby="beyond-heading" tabIndex={-1}>
    <div className="section-shell">
      <div className="beyond-heading" data-reveal><Eyebrow>Beyond engineering</Eyebrow><h2 id="beyond-heading" className="display-heading">Still drawn<br />to the mountains.</h2><p>Some things stay with you.</p></div>
      <div className="ski-editorial">
        <figure className="ski-portrait" data-reveal><img src={asset('ski-front.webp')} width="709" height="944" alt="Brendan with his skis and poles among snow-covered trees, wearing goggles, mustard ski pants, and a blue backpack." loading="lazy" decoding="async" /><figcaption><span>Outside the lab</span><span>Brendan / On snow</span></figcaption></figure>
        <div className="ski-story" data-reveal><p className="eyebrow">Skiing / A lifelong thread</p><h3>Read the terrain.<br />Find a line.</h3><p>{beyond.skiing}</p><div className="ski-notes"><span>Grouse Mountain</span><span>Vancouver Ski Team</span><span>FIS-level racing</span></div><div className="ski-secondary"><figure><img src={asset('ski-back.webp')} width="709" height="1258" alt="Brendan, seen from behind with his navy backpack, preparing to ski a snowy route with a group." loading="lazy" decoding="async" /></figure><figure><img src={asset('ski-snow.webp')} width="709" height="944" alt="Brendan standing with ski poles in deep fresh snow among trees." loading="lazy" decoding="async" /></figure></div></div>
      </div>
      <div className="beyond-other"><div className="cycling" data-reveal><p className="eyebrow">On two wheels</p><h3>A different pace.</h3><p>{beyond.biking}</p><svg viewBox="0 0 440 105" fill="none" aria-hidden="true"><path d="M0 85C30 85 36 65 68 72S97 30 131 44 176 16 210 35 245 12 270 28 302 50 331 31 372 57 410 32L440 15" stroke="currentColor" strokeWidth="1" /><path d="M0 104h440" stroke="currentColor" strokeOpacity=".25" /></svg></div><div className="travel" data-reveal><p className="eyebrow">Further afield</p><h3>A little more perspective.</h3><p>Places I’ve had the chance to explore.</p><ul>{beyond.travel.map(place => <li key={place}>{place}</li>)}</ul></div></div>
    </div>
  </section>
}
