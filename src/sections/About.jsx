
function About() {
  return (
    <section className="about" id="about">
      <p className="section-label">A LITTLE ABOUT ME</p>

      <h2>
        Curious mind.
        <br />
        <span>Building with purpose.</span>
      </h2>

      <div className="about-content">
        <p>
          I'm Ikwom Christopher, an aspiring AI and Backend Engineer
          passionate about using technology to solve real-world
          problems.
        </p>

        <p>
          My journey into software engineering is driven by
          curiosity, consistency, and a desire to understand
          how things work, not just how to make them work.
        </p>

        <p>
          Currently, I'm deepening my Python skills, exploring
          backend development, and learning how AI can create
          meaningful solutions.
        </p>

        <p>
          I also contribute to collaborative projects where I
          get to learn, solve problems, and grow as an engineer.
        </p>
      </div>

      <div className="about-focus">
        <p className="section-label">WHAT I'M EXPLORING</p>

        <div className="focus-grid">
          <div className="focus-card">
            <span>01</span>
            <h3>Backend Development</h3>
            <p>
              Building APIs, working with databases, and
              understanding how applications work behind the scenes.
            </p>
          </div>

          <div className="focus-card">
            <span>02</span>
            <h3>Artificial Intelligence</h3>
            <p>
              Exploring AI concepts and learning how intelligent
              systems can solve practical problems.
            </p>
          </div>

          <div className="focus-card">
            <span>03</span>
            <h3>Cybersecurity</h3>
            <p>
              Learning how to identify vulnerabilities and build
              safer digital systems.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;