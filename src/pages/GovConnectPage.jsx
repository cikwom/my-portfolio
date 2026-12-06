
function GovConnectPage() {
  return (
    <section className="project-detail">
      <p className="section-label">PROJECT CASE STUDY / 03</p>

      <h1>
        GovConnect-X
        <br />
        <span>Connecting citizens through technology.</span>
      </h1>

      <p className="project-detail-intro">
        GovConnect-X is a digital platform focused on
        improving how citizens access government services.
      </p>

      <div className="project-detail-block">
        <h2>The Problem</h2>
        <p>
          Accessing government services can involve
          complicated processes and disconnected channels.
          Digital platforms can help make these services
          easier to access.
        </p>
      </div>

      <div className="project-detail-block">
        <h2>The Project</h2>
        <p>
          GovConnect-X aims to provide a digital connection
          between citizens and government services.
        </p>
      </div>

      <div className="project-detail-block">
        <h2>Technical Focus</h2>
        <p>
          Working with backend development, API design,
          database integration, and application structure.
        </p>
      </div>

      <div className="project-detail-block">
        <h2>Technology Stack</h2>
        <div className="project-tech">
          <span>Python</span>
          <span>FastAPI</span>
          <span>SQLAlchemy</span>
          <span>SQLite</span>
        </div>
      </div>

      <p className="project-status">
        STATUS: DEVELOPMENT PROJECT
      </p>
    </section>
  );
}

export default GovConnectPage;
