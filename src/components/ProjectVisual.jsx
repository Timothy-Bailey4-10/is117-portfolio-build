// Screenshot, or an honest placeholder when there isn't one yet.
export default function ProjectVisual({ project, eager = false }) {
  if (project.image) {
    return (
      <div className="shot">
        <img
          src={project.image}
          alt={project.imageAlt}
          width="1280"
          height="800"
          loading={eager ? "eager" : "lazy"}
        />
      </div>
    );
  }
  return (
    <div className="shot shot-empty" role="img" aria-label="No screenshot yet">
      <span className="mono">{"<screenshot after first deploy />"}</span>
    </div>
  );
}
