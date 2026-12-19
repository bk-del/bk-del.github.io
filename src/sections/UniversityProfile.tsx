import { links } from '../data/portfolio'
import { ExternalLink } from '../components/Primitives'

export function UniversityProfile() {
  return (
    <section className="university-profile section-shell" aria-labelledby="university-profile-heading">
      <h2 id="university-profile-heading">U of A convocation profile</h2>
      <p>
        The Faculty of Engineering profiled my path into Engineering Physics, from rethinking how I studied
        after a difficult first year to co-leading ARVP’s electrical team and discovering an interest in
        reinforcement learning.
      </p>
      <ExternalLink href={links.university}>Read the Convocation ’26 profile</ExternalLink>
    </section>
  )
}
