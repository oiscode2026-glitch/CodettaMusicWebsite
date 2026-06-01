import { schoolBenefits, teachingMethods, values } from "../data/content";

function About() {
  return (
    <>
      <section id="about" className="section">
        <div className="container two-column">
          <div>
            <p className="eyebrow">About Codetta Music</p>
            <h2>Structured Learning With Real-World Music Industry Relevance</h2>
            <p>
              Codetta Music provides structured music education designed for institutions that want depth,
              professionalism, and long-term student growth. We collaborate with IB, Cambridge, Montessori,
              GES, and WAEC schools to build strong, future-ready programs.
            </p>
            <p>
              Our instructors are practicing industry professionals who combine technical teaching,
              mentorship, real-world project execution, and immersive learning experiences.
            </p>
          </div>

          <article id="director" className="director-card">
            <p className="eyebrow">Executive Director</p>
            <h3>Dr. Emmanuel Osei-Owusu</h3>
            <ul>
              <li>PhD in Music</li>
              <li>Experienced in IB (MYP, DP, IGCSE)</li>
              <li>Multi-instrumentalist: Piano and Violin</li>
              <li>International school experience in Ghana and India</li>
              <li>Professional orchestral performance background</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="section section-panel">
        <div className="container vmv-grid">
          <article className="surface-card">
            <h3>Vision</h3>
            <p>Revolutionize music education with real-world connections that shape globally relevant musicians.</p>
          </article>
          <article className="surface-card">
            <h3>Mission</h3>
            <p>Equip students with the practical skills and confidence needed to thrive in music and life.</p>
          </article>
          <article className="surface-card values-card">
            <h3>Core Values</h3>
            <ul>
              {values.map((value) => (
                <li key={value}>{value}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section id="method" className="section">
        <div className="container split-grid">
          <article className="surface-card">
            <p className="eyebrow">Teaching Method</p>
            <h3>How We Teach for Lasting Growth</h3>
            <ul>
              {teachingMethods.map((method) => (
                <li key={method}>{method}</li>
              ))}
            </ul>
          </article>

          <article className="surface-card">
            <p className="eyebrow">Benefits for Schools</p>
            <h3>Why Institutions Choose Codetta Music</h3>
            <ul>
              {schoolBenefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </>
  );
}

export default About;
