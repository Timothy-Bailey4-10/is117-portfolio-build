// A project's title, linked to its GitHub Pages demo. The portfolio itself is
// skipped (`self: true`): it would only link to the page you're already on.
export default function ProjectTitle({ project }) {
  if (project.self || project.status !== "live") return project.title;
  return (
    <a className="title-link" href={project.demoUrl} rel="noopener" target="_blank">
      {project.title}
      <span className="sr-only"> (live demo, opens in a new tab)</span>{" "}
      <span className="title-link-icon" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}
