import { ArrowUpRight, BrainCircuit, FileText, Layers3, Smartphone } from "lucide-react";
import NowBuilding from "@/components/sections/NowBuilding";
import { projects } from "@/lib/data/projects";

const projectIcons = [BrainCircuit, FileText, Layers3];

export default function Projects() {
  const featured = projects.find((project) => project.featured);
  const otherProjects = projects.filter((project) => !project.featured);

  return (
    <section id="work" className="wrap section">
      <div className="section-heading">
        <h2>What I’ve built</h2>
        <p>Live products and open-source projects.</p>
      </div>
      <NowBuilding />
      {featured && (
        <article className="campus-feature">
          <div>
            <p className="eyebrow">Live on Google Play</p>
            <h3>{featured.name}</h3>
            <p>{featured.desc}</p>
            <a className="text-link" href={featured.link} target="_blank" rel="noreferrer">
              View on Google Play <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="campus-art" aria-hidden="true"><Smartphone size={78} strokeWidth={1.1} /></div>
        </article>
      )}
      <div className="project-grid">
        {otherProjects.map((project, index) => {
          const Icon = projectIcons[index] ?? Layers3;
          return (
            <a className="project-card" key={project.name} href={project.link} target="_blank" rel="noreferrer">
              <div className="project-icons">
                <span><Icon size={23} strokeWidth={1.7} aria-hidden="true" /></span>
                <ArrowUpRight size={20} aria-hidden="true" />
              </div>
              <h3>{project.name}</h3>
              <p>{project.desc}</p>
              <ul aria-label="Technologies">
                {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </a>
          );
        })}
      </div>
    </section>
  );
}
