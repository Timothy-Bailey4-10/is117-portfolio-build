import { links } from "../data/links.js";

export default function Contact() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="panel contact-panel">
          <h2 id="contact-title">Let's talk</h2>
          <p className="lead">
            I'm looking for an <strong>AI engineer internship</strong>. The fastest way to reach
            me is a GitHub issue on this site's repository, or a LinkedIn message.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={links.contactIssue} rel="noopener" target="_blank">
              Contact me on GitHub <span aria-hidden="true">↗</span>
            </a>
            <a className="btn btn-ghost" href={links.linkedin} rel="noopener" target="_blank">
              Message on LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p className="fine-print">
            GitHub issues are public, so please don't include a phone number or other private
            details. You'll need a GitHub account. If you don't have one, use LinkedIn.
          </p>
        </div>
      </div>
    </section>
  );
}
