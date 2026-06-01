import { instruments, programs } from "../data/content";

function Programs() {
  return (
    <>
      <section id="programs" className="section">
        <div className="container">
          <p className="eyebrow">Programs</p>
          <h2>Comprehensive Programs for Modern Music Education</h2>
          <div className="program-grid">
            {programs.map((program) => (
              <article key={program.title} className="program-card">
                <span className="program-icon" aria-hidden="true">
                  {program.icon}
                </span>
                <h3>{program.title}</h3>
                <p className="program-subtitle">{program.subtitle}</p>
                <p>{program.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="instruments" className="section section-panel">
        <div className="container">
          <p className="eyebrow">Instruments</p>
          <h2>Instruments Students Can Master</h2>
          <div className="instrument-grid">
            {instruments.map((instrument) => (
              <article key={instrument} className="instrument-card">
                <span className="instrument-glyph" aria-hidden="true">
                  ♪
                </span>
                <h3>{instrument}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Programs;
