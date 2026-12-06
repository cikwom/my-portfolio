
function Journey() {
  return (
    <section className="journey" id="journey">
      <p className="section-label">MY ENGINEERING JOURNEY</p>

      <h2>
        Learning today.
        <br />
        <span>Building for tomorrow.</span>
      </h2>

      <p className="journey-description">
        I'm continuously developing my technical skills
        through hands-on practice, experimentation,
        and real-world projects.
      </p>

      <div className="journey-grid">
        <div className="journey-card">
          <h3>Python & Backend</h3>
          <p>
            Strengthening my Python foundations and
            learning to build APIs and backend systems.
          </p>
          <span>Currently learning</span>
        </div>

        <div className="journey-card">
          <h3>Artificial Intelligence</h3>
          <p>
            Exploring AI, machine learning, and how
            intelligent applications are developed.
          </p>
          <span>Exploring</span>
        </div>

        <div className="journey-card">
          <h3>Cybersecurity</h3>
          <p>
            Developing security awareness and learning
            how to identify weaknesses in digital systems.
          </p>
          <span>Building foundations</span>
        </div>
      </div>
    </section>
  );
}

export default Journey;
