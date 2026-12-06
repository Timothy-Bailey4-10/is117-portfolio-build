import { links } from "../data/links.js";

// Spec-sheet profile (PLAN.md → Specification A, "Profile panel"). No email row:
// contact goes through GitHub issues. Music rows are on hold.
const rows = [
  ["Discipline", "Business & Information Systems", "NJIT · Class of 2028"],
  ["Goal", "AI engineer internship", "→ Forward Deployed Engineer"],
  ["Building since", "2023", "first HTML/CSS sites"],
  ["Currently", "Building portfolio", null],
];

export default function ProfilePanel() {
  return (
    <section className="panel profile" aria-labelledby="profile-title">
      <h2 className="panel-label" id="profile-title">
        Profile
      </h2>
      <dl className="profile-rows">
        {rows.map(([label, value, note]) => (
          <div className="profile-row" key={label}>
            <dt>{label}</dt>
            <dd>
              <span className="value">{value}</span>
              {note && <span className="note"> {note.startsWith("→") ? "" : "· "}{note}</span>}
            </dd>
          </div>
        ))}
        <div className="profile-row">
          <dt>GitHub</dt>
          <dd className="with-action">
            <span className="mono">@Timothy-Bailey4-10</span>
            <a className="chip" href={links.github} rel="noopener" target="_blank">
              Open <span aria-hidden="true">↗</span>
              <span className="sr-only"> GitHub profile (opens in a new tab)</span>
            </a>
          </dd>
        </div>
        <div className="profile-row">
          <dt>LinkedIn</dt>
          <dd className="with-action">
            <span className="mono">Timothy Bailey</span>
            <a className="chip" href={links.linkedin} rel="noopener" target="_blank">
              Open <span aria-hidden="true">↗</span>
              <span className="sr-only"> LinkedIn profile (opens in a new tab)</span>
            </a>
          </dd>
        </div>
        <div className="profile-row">
          <dt>Résumé</dt>
          <dd className="with-action">
            <span className="mono">1 page · PDF</span>
            <a className="chip" href={links.resumePdf}>
              PDF <span aria-hidden="true">↓</span>
              <span className="sr-only"> résumé</span>
            </a>
          </dd>
        </div>
      </dl>
    </section>
  );
}
