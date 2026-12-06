import { links } from "../data/links.js";

const items = [
  { label: "GitHub", detail: "@Timothy-Bailey4-10 · repos and commit history", href: links.github, external: true },
  { label: "LinkedIn", detail: "Profile, education and activity", href: links.linkedin, external: true },
  { label: "Résumé", detail: "One page, PDF · no phone or email", href: links.resumePdf, external: false },
  { label: "This site's source", detail: "Plan, checks and React code", href: links.source, external: true },
];

export default function Materials() {
  return (
    <section className="section" id="materials" aria-labelledby="materials-title">
      <div className="container">
        <div className="section-head">
          <h2 id="materials-title">Résumé &amp; profiles</h2>
        </div>
        <ul className="materials">
          {items.map((m) => (
            <li key={m.label}>
              <a
                className="panel material card-link"
                href={m.href}
                {...(m.external ? { target: "_blank", rel: "noopener" } : {})}
              >
                <span className="index-title">
                  {m.label} <span aria-hidden="true">{m.external ? "↗" : "↓"}</span>
                </span>
                <span className="index-tagline">{m.detail}</span>
                {m.external && <span className="sr-only">(opens in a new tab)</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
