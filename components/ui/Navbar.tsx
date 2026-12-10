import { ArrowUpRight } from "lucide-react";

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="wrap nav-inner">
        <a className="wordmark" href="#top">
          <span aria-hidden="true">S.</span> Shubham Solanki
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#log">Experience</a>
          <a className="nav-contact" href="#contact">Contact <ArrowUpRight size={15} aria-hidden="true" /></a>
        </nav>
      </div>
    </header>
  );
}
