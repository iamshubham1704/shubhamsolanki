import { experiences } from "@/lib/data/experience";

export default function Experience() {
  return (
    <section id="log" className="experience section">
      <div className="wrap">
        <div className="section-heading"><h2>Experience</h2></div>
        {experiences.map((experience) => (
          <article className="experience-entry" key={experience.company}>
            <div>
              <p className="eyebrow">{experience.duration}</p>
              <h3>{experience.role}</h3>
              <p>{experience.company}</p>
            </div>
            <ul>
              {experience.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
