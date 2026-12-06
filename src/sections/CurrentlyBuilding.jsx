import { Link } from "react-router-dom";
function CurrentlyBuilding() {
  return (
    <section className="building" id="building">
      <p className="section-label">SELECTED PROJECTS</p>

      <h2>
        Ideas, experiments &
        <br />
        <span>real-world engineering.</span>
      </h2>

      <p className="projects-intro">
        A collection of projects I'm building, contributing to,
        and learning from along my engineering journey.
      </p>

      <div className="project-grid">

        {/* FOUND-X */}
        <article className="project-card">
          <p className="project-status">01 / IN PROGRESS</p>

         <h3>
            <Link to="/projects/found-x">Found-X ↗</Link>
        </h3>

          <p className="project-description">
            A lost-and-found platform designed to help people
            report missing items, discover possible matches,
            and reunite owners with their belongings.
          </p>

          <div className="project-details">
            <p><strong>Focus</strong></p>
            <p>Building a practical lost-and-found solution.</p>
          </div>

          <div className="project-details">
            <p><strong>Technologies</strong></p>
            <div className="project-tech">
              <span>Python</span>
              <span>FastAPI</span>
              <span>SQLite</span>
            </div>
          </div>
        </article>

        {/* NATIVITY GUARD */}
        <article className="project-card">
          <p className="project-status">02 / CONTRIBUTOR</p>

        <h3>
            <Link to="/projects/nativity-guard">
            Nativity Guard ↗
            </Link>
        </h3>

          <p className="project-description">
            A community safety and emergency response platform
            focused on location-based services and helping
            coordinate emergency responders.
          </p>

          <div className="project-details">
            <p><strong>My contribution</strong></p>
            <p>Contributing to location services and responder-location features.</p>
          </div>

          <div className="project-details">
            <p><strong>Technologies</strong></p>
            <div className="project-tech">
              <span>Go</span>
              <span>React</span>
              <span>Location Services</span>
            </div>
          </div>
        </article>

        {/* GOVCONNECT-X */}
        <article className="project-card">
          <p className="project-status">03 / DEVELOPMENT</p>

        <h3>
         <Link to="/projects/govconnect-x">
         GovConnect-X ↗
         </Link>
        </h3>

          <p className="project-description">
            A digital platform focused on improving how
            citizens access government services.
          </p>

          <div className="project-details">
            <p><strong>Focus</strong></p>
            <p>Developing backend services for a citizen-focused platform.</p>
          </div>

          <div className="project-details">
            <p><strong>Technologies</strong></p>
            <div className="project-tech">
              <span>Python</span>
              <span>FastAPI</span>
              <span>SQLAlchemy</span>
            </div>
          </div>
        </article>

      </div>
    </section>
  );
}

export default CurrentlyBuilding;
