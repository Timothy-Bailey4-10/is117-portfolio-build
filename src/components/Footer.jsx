import { links } from "../data/links.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner mono">
        <span>© 2026 Timothy Bailey · IS117 course project, Section 007</span>
        <span>
          React + Vite · Fira Sans &amp; Fira Mono ·{" "}
          <a href={links.source} rel="noopener" target="_blank">
            source
          </a>
        </span>
      </div>
    </footer>
  );
}
