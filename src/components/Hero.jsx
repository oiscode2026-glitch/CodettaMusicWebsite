function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">Music Education Reimagined</p>
          <h1>Codetta Music</h1>
          <p className="tagline">Bridging Music Education with Real-World Industry Experience</p>
          <p className="lead">
            Structured, career-oriented music education beyond a hobby, designed to shape confident creators,
            performers, and future leaders.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#partnership">
              Partner With Us
            </a>
            <a className="btn btn-secondary" href="#programs">
              Explore Programs
            </a>
          </div>

          <div className="hero-metrics" role="list" aria-label="Impact metrics">
            <div role="listitem">
              <strong>IB | Cambridge | Montessori</strong>
              <span>Global curriculum alignment</span>
            </div>
            <div role="listitem">
              <strong>Industry Professionals</strong>
              <span>Mentors with performance expertise</span>
            </div>
            <div role="listitem">
              <strong>Project-Based Learning</strong>
              <span>Real outcomes and live showcases</span>
            </div>
          </div>
        </div>

        <aside className="hero-card" aria-label="Music education highlight">
          <h2>Studio to Stage Learning</h2>
          <p>
            From foundational theory to digital production and live performance, students build practical skills for
            the modern music world.
          </p>
          <div className="waveform" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <p className="card-footnote">Immersive. Structured. Career-Oriented.</p>
        </aside>
      </div>
    </section>
  );
}

export default Hero;
