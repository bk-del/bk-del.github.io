export function About() {
  return (
    <section className="compact-about section-shell" id="about" aria-labelledby="about-heading" tabIndex={-1}>
      <div>
        <h2 id="about-heading">About me</h2>
        <p>
          In 2023, our University of Alberta team took Arctos, our autonomous submarine, to RoboSub at the
          U.S. Navy’s TRANSDEC facility in San Diego. We faced 33 other teams from around the world. Worn
          Anderson connectors slipped loose during our semifinal run, taking four motors offline. We still
          finished third.
        </p>
        <p>
          A year later, we were poised for our best finish yet. We had just secured our highest semifinal
          score in team history and earned a place in the finals.
        </p>
        <p>
          Then, during our final practice run, Arctos’s hull failed. Litres of water flooded the electronics
          compartment, destroying our onboard computer and other electronics.
        </p>
        <p>
          For five hours, we swapped electronics, reconfigured the internal layout and worked to fit a
          replacement Jetson. We fought until the last second to get back in the water. We came close, but we
          couldn’t do it.
        </p>
        <p>Those two competitions fundamentally changed how I approached system design.</p>
        <p>
          <strong>
            How could we prevent the failures we’d experienced? And if something unexpected happened, how
            could we still compete?
          </strong>
        </p>
        <p>
          As electrical co-lead, I worked with my team to redesign the electrical system around the platform
          we already had. We presented our designs to ARVP alumni during preliminary design reviews and asked
          for their feedback as we worked through every known point of failure.
        </p>
        <p>
          Our goal was to be ready for the next run, even if something went wrong. We built in leak detection
          and shutdown protection and kept a complete backup system ready to swap in at any moment.
        </p>
        <p>
          Achieving that meant developing a team capable of tackling our most ambitious year yet. My co-lead
          and I redefined onboarding, helping new members progress from learning basic electronics to
          designing circuit boards and taking ownership of entire subsystems.
        </p>
        <p>
          Our 27-person electrical team built a completely new electrical system. We helped build two new
          autonomous underwater vehicles, kept Arctos running and brought both new vehicles to competition.
        </p>
        <a className="about-arvp" href="#/projects/arvp">
          My journey at ARVP <span aria-hidden="true">→</span>
        </a>
        <p>
          Growing up, I raced alpine skiing at the FIS level with Grouse Mountain and the Vancouver Ski Team.
          I also competed in road cycling. I still try to get out to ski and ride road and mountain bikes
          whenever I get the chance.
        </p>
      </div>
    </section>
  )
}
