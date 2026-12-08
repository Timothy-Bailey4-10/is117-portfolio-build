import { projects } from "../data/projects.js";
import ProjectVisual from "./ProjectVisual.jsx";
import ProjectTitle from "./ProjectTitle.jsx";

function Evidence({ project }) {
  return (
    <ul className="evidence" aria-label="Evidence">
      <li>
        {project.status === "live" ? (
          <a className="btn btn-primary" href={project.demoUrl} rel="noopener" target="_blank">
            Live demo <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <span className="btn btn-disabled" aria-disabled="true">
            Demo in progress
          </span>
        )}
      </li>
      <li>
        <a className="btn btn-ghost" href={project.repoUrl} rel="noopener" target="_blank">
          Repository <span aria-hidden="true">↗</span>
        </a>
      </li>
      <li>
        <a className="btn btn-ghost" href={project.checksUrl} rel="noopener" target="_blank">
          {project.checksLabel} <span aria-hidden="true">↗</span>
        </a>
      </li>
    </ul>
  );
}

export default function ProjectArticle({ project }) {
  const i = projects.indexOf(project);
  const next = projects[(i + 1) % projects.length];
  const { who, built, checked } = project.thirtySeconds;
  const { mine, team, ai } = project.contribution;

  return (
    <article className="article">
      <div className="container narrow">
        <a className="back-link" href="#projects">
          <span aria-hidden="true">←</span> All projects
        </a>

        <header className="article-head">
          <p className="eyebrow">
            {project.badge} · {project.date}
          </p>
          <h1 id="page-title" tabIndex={-1}>
            <ProjectTitle project={project} />
          </h1>
          <p className="lead">{project.tagline}</p>
          <ul className="skill-tags" aria-label="Skills shown">
            {project.skills.map((s) => (
              <li key={s} className="badge">
                {s}
              </li>
            ))}
          </ul>
          <Evidence project={project} />
        </header>

        <div className="article-grid">
          <section className="panel" aria-labelledby="summary-title">
            <h2 className="panel-label" id="summary-title">
              30-second summary
            </h2>
            <dl className="profile-rows">
              <div className="profile-row">
                <dt>Who it's for</dt>
                <dd>{who}</dd>
              </div>
              <div className="profile-row">
                <dt>What I built</dt>
                <dd>{built}</dd>
              </div>
              <div className="profile-row">
                <dt>How I checked</dt>
                <dd>{checked}</dd>
              </div>
            </dl>
          </section>

          <section className="panel contribution" aria-labelledby="contrib-title">
            <h2 className="panel-label" id="contrib-title">
              My contribution
            </h2>
            <div className="contrib-body">
              <ul className="ticks">
                {mine.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
              {team && (
                <p>
                  <span className="stack-label">Team</span> {team.name} (
                  <a href={`https://github.com/${team.handle}`} rel="noopener" target="_blank">
                    @{team.handle}
                  </a>
                  ): {team.work}
                </p>
              )}
              <p>
                <span className="stack-label">AI help</span> {ai}
              </p>
            </div>
          </section>
        </div>

        <ProjectVisual project={project} eager />

        {project.sections.map((s) => (
          <section className="prose" key={s.heading}>
            <h2>{s.heading}</h2>
            {(s.body ?? []).map((para) => (
              <p key={para}>{para}</p>
            ))}
            {s.decisions && (
              <dl className="decisions">
                {s.decisions.map((d) => (
                  <div key={d.label}>
                    <dt>{d.label}</dt>
                    <dd>{d.text}</dd>
                  </div>
                ))}
              </dl>
            )}
          </section>
        ))}

        <p className="stack">
          <span className="stack-label">Stack</span>
          <span className="mono">{project.stack.join(", ")}</span>
        </p>

        <nav className="article-foot" aria-label="More projects">
          <a className="back-link" href="#projects">
            <span aria-hidden="true">←</span> All projects
          </a>
          <a className="panel next-link card-link" href={`#/projects/${next.slug}`}>
            <span className="panel-label">Next project</span>
            <span className="index-title">
              {next.title} <span aria-hidden="true">→</span>
            </span>
          </a>
        </nav>
      </div>
    </article>
  );
}
