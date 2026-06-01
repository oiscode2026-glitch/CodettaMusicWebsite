import { workshopTimeline } from "../data/content";

function Workshop() {
  return (
    <section id="workshop" className="section workshop-highlight">
      <div className="container">
        <p className="eyebrow">Summer Workshop</p>
        <h2>4-Week Band Workshop for Ages 10+</h2>
        <p className="lead workshop-lead">
          A high-energy learning experience blending rehearsals, performance coaching, and creative collaboration,
          ending in a final live concert.
        </p>

        <div className="workshop-pillars" role="list" aria-label="Summer workshop outcomes">
          <span role="listitem">Band rehearsals + performance training</span>
          <span role="listitem">Final live concert experience</span>
          <span role="listitem">Collaboration, creativity, and confidence</span>
        </div>

        <div className="timeline">
          {workshopTimeline.map((item) => (
            <article key={item.week} className="timeline-item">
              <div className="timeline-dot" aria-hidden="true" />
              <div>
                <p className="timeline-week">{item.week}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Workshop;
