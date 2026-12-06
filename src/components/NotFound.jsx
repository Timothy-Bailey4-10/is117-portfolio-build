export default function NotFound() {
  return (
    <section className="section">
      <div className="container narrow">
        <p className="eyebrow mono">404</p>
        <h1 id="page-title" tabIndex={-1}>
          This page doesn't exist
        </h1>
        <p className="lead">The link may be mistyped, or the project may have moved.</p>
        <a className="btn btn-primary" href="#projects">
          Back to projects
        </a>
      </div>
    </section>
  );
}
