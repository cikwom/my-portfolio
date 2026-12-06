
function FoundXPage() {
  return (
    <section className="project-detail">
      <p className="section-label">PROJECT CASE STUDY / 01</p>

      <h1>
        Found-X
        <br />
        <span>Reuniting people with what matters.</span>
      </h1>

      <p className="project-detail-intro">
        Found-X is a lost-and-found platform designed
        to make reporting missing items and discovering
        possible matches easier.
      </p>

      <div className="project-detail-block">
        <h2>The Problem</h2>
        <p>
          When people lose personal belongings, finding
          them again can be difficult. Information about
          lost and found items is often scattered.
        </p>
      </div>

      <div className="project-detail-block">
        <h2>The Proposed Solution</h2>
        <p>
          Found-X aims to provide a central platform where
          users can report lost items, report found items,
          and discover possible matches.
        </p>
      </div>

      <div className="project-detail-block">
        <h2>Technology Stack</h2>
        <div className="project-tech">
          <span>Python</span>
          <span>FastAPI</span>
          <span>SQLite</span>
        </div>
      </div>

      <p className="project-status">
        CURRENT STATUS: IN PROGRESS
      </p>
    </section>
  );
}

export default FoundXPage;
