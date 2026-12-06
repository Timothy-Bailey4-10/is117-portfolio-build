import { useState } from "react";
import logo from "../assets/tb-logo-128.png";

// The React idea from PLAN.md: one piece of state (menuOpen) and the view is a
// function of it. The class, aria-expanded and label can't drift out of sync.
export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top" onClick={close}>
          <img className="brand-mark" src={logo} alt="" width="32" height="32" />
          <span className="brand-name">timothy bailey</span>
          <span className="brand-suffix">/portfolio</span>
        </a>
        <button
          type="button"
          className="menu-button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={menuOpen ? "site-nav open" : "site-nav"} aria-label="Main">
          <a href="#projects" onClick={close}>
            Projects
          </a>
          <a href="#about" onClick={close}>
            About
          </a>
          <a href="#materials" onClick={close}>
            Résumé &amp; profiles
          </a>
          <a className="btn btn-primary btn-small" href="#contact" onClick={close}>
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
