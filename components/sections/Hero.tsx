import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="wrap hero">
      <div className="hero-copy">
        <p className="eyebrow">Product engineer &amp; AI builder</p>
        <h1>I build products<br className="hero-break" /> people <em>use.</em></h1>
        <p className="hero-intro">
          I’m Shubham Solanki. I take ideas from prototype to launch across mobile, backend, and AI.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">
            Explore my work <ArrowDown size={17} aria-hidden="true" />
          </a>
          <a className="text-link" href="https://github.com/iamshubham1704" target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
      <figure className="hero-photo">
        <Image
          src="/milestones/4.png"
          alt="Shubham with his team holding trophies and certificates at an Azure Developer Community event"
          fill
          preload
          sizes="(max-width: 760px) 92vw, 42vw"
        />
        <figcaption>With the team at Azure Developer Community</figcaption>
      </figure>
      <dl className="hero-metrics">
        <div><dt>CollegePaglu students</dt><dd>1,500+</dd></div>
        <div><dt>MicroKahani content views</dt><dd>200K+</dd></div>
        <div><dt>Launch partner’s audience</dt><dd>15M+</dd></div>
      </dl>
    </section>
  );
}
