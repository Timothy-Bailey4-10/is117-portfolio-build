import { useState } from "react";
import { projects } from "../data/projects.js";
import ProjectVisual from "./ProjectVisual.jsx";
import ProjectTitle from "./ProjectTitle.jsx";

const href = (p) => `#/projects/${p.slug}`;

function StatusBadge({ project }) {
  return project.status === "live" ? (
    <span className="badge badge-live">● Live</span>
  ) : (
    <span className="badge">In progress</span>
  );
}

function Stack({ project }) {
  return (
    <p className="stack">
      <span className="stack-label">Stack</span>
      <span className="mono">{project.stack.join(", ")}</span>
    </p>
  );
}

// Desktop: index list + one large detail card. Phones: stacked cards.
// The whole card opens the project's article (S1: ≤ 2 taps): "Read the article"
// is stretched over the card, and the title sits above it as the demo link.
export default function Projects() {
  const [activeSlug, setActiveSlug] = useState(projects[0].slug);
  const active = projects.find((p) => p.slug === activeSlug);

  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head">
          <h2 id="projects-title">Projects</h2>
          <p className="section-note">
            {projects.length} course projects · each one links to its live demo, code and checks
          </p>
        </div>

        {/* Desktop layout */}
        <div className="project-browser">
          <nav className="panel project-index" aria-label="Project index">
            <p className="panel-label">
              Index <span className="count">{projects.length}</span>
            </p>
            <ul>
              {projects.map((p) => (
                <li key={p.slug}>
                  <a
                    href={href(p)}
                    className={p.slug === activeSlug ? "index-item active" : "index-item"}
                    aria-current={p.slug === activeSlug ? "true" : undefined}
                    onMouseEnter={() => setActiveSlug(p.slug)}
                    onFocus={() => setActiveSlug(p.slug)}
                  >
                    <span className="index-title">{p.title}</span>
                    <span className="index-tagline">{p.tagline}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="panel project-detail card-link card-stretch" key={active.slug}>
            <div className="detail-head">
              <h3>
                <ProjectTitle project={active} />
              </h3>
              <span className="badge">{active.badge}</span>
            </div>
            <div className="detail-body">
              <ProjectVisual project={active} eager />
              <div className="detail-text">
                <p className="detail-tagline">{active.tagline}</p>
                <p>{active.summary}</p>
                <p className="for-line">
                  <span className="stack-label">For</span> {active.audience}
                </p>
                <Stack project={active} />
                <div className="detail-foot">
                  <StatusBadge project={active} />
                  <a className="read-more" href={href(active)}>
                    Read the article<span className="sr-only">: {active.title}</span>{" "}
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Phone layout */}
        <ul className="project-cards">
          {projects.map((p) => (
            <li key={p.slug}>
              <div className="panel project-card card-link card-stretch">
                <ProjectVisual project={p} />
                <div className="card-text">
                  <div className="detail-head">
                    <h3>
                      <ProjectTitle project={p} />
                    </h3>
                    <StatusBadge project={p} />
                  </div>
                  <p className="badge-line mono">{p.badge}</p>
                  <p>
                    <span className="stack-label">For</span> {p.audience}
                  </p>
                  <a className="read-more" href={href(p)}>
                    Read the article<span className="sr-only">: {p.title}</span>{" "}
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
