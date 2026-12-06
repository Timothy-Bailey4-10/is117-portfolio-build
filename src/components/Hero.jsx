import ProfilePanel from "./ProfilePanel.jsx";
import TypedName from "./TypedName.jsx";
import { links } from "../data/links.js";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-text">
          <TypedName text="Timothy Bailey" />
          <div className="name-line" aria-hidden="true" />
          <p className="eyebrow">IS117 student | Aiming for an AI engineer internship</p>
          <p className="lead">
            I study Business &amp; Information Systems at NJIT and build web projects for real
            audiences. Each project below shows who it was for, what I built myself, and how I
            checked it.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              See projects
            </a>
            <a className="btn btn-ghost" href={links.resumePdf}>
              Résumé (PDF)
            </a>
          </div>
        </div>
        <ProfilePanel />
      </div>
    </section>
  );
}
