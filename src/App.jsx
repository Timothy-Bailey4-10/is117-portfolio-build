import { useEffect, useState } from "react";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Projects from "./components/Projects.jsx";
import About from "./components/About.jsx";
import Materials from "./components/Materials.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ProjectArticle from "./components/ProjectArticle.jsx";
import NotFound from "./components/NotFound.jsx";
import { findProject } from "./data/projects.js";

// Tiny hash router: "#/projects/<slug>" is an article, anything else is the home
// page (where "#projects", "#contact"… are plain section anchors).
// Hash URLs keep working on GitHub Pages, which can't rewrite paths for a SPA.
function useHash() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return hash;
}

export default function App() {
  const hash = useHash();
  const route = hash.startsWith("#/") ? hash.slice(2) : null;
  const slug = route?.startsWith("projects/") ? route.slice("projects/".length) : null;
  const project = slug ? findProject(slug) : null;

  // After the view changes, put the reader where the link pointed.
  useEffect(() => {
    if (route) {
      window.scrollTo(0, 0);
      document.getElementById("page-title")?.focus();
    } else if (hash.length > 1) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [hash, route]);

  let page;
  if (!route) {
    document.title = "Timothy Bailey — Student builder | IS117 Portfolio";
    page = (
      <>
        <Hero />
        <Projects />
        <About />
        <Materials />
        <Contact />
      </>
    );
  } else if (project) {
    document.title = `${project.title} — Timothy Bailey`;
    page = <ProjectArticle project={project} />;
  } else {
    document.title = "Page not found — Timothy Bailey";
    page = <NotFound />;
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1}>
        {page}
      </main>
      <Footer />
    </>
  );
}
