import { ArrowUpRight } from "lucide-react";

export default function Closing() {
  return (
    <section id="contact" className="wrap contact">
      <div className="contact-panel">
        <div>
          <h2>Let’s connect.</h2>
          <p>Find me on LinkedIn and GitHub.</p>
        </div>
        <div className="contact-links">
          <a className="button button-primary" href="https://www.linkedin.com/in/iamshubhamsolanki" target="_blank" rel="noreferrer">
            LinkedIn <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <a className="text-link" href="https://github.com/iamshubham1704" target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
