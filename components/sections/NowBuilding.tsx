import { ArrowUpRight, Clapperboard } from "lucide-react";

export default function NowBuilding() {
  return (
    <article id="now" className="broll-feature">
      <div className="broll-copy">
        <p className="live-label"><span aria-hidden="true" /> Live</p>
        <h3>Broll AI</h3>
        <a className="text-link" href="https://trybroll.com" target="_blank" rel="noreferrer">
          Visit Broll AI <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
      <div className="broll-impact">
        <Clapperboard size={30} strokeWidth={1.5} aria-hidden="true" />
        <dl>
          <div><dt>Users</dt><dd>200+</dd></div>
          <div><dt>Production houses</dt><dd>2</dd></div>
        </dl>
      </div>
    </article>
  );
}
