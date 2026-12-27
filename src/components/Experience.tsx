import { experience, workStudies } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";
import { StudyCards } from "./StudyCards";

export function Timeline() {
  return (
    <div className="timeline">
      {experience.map(job => (
        <article className="job" key={job.company}>
          <div className="job-meta">
            <strong>{job.dates}</strong>
            <span>{job.location}</span>
          </div>
          <div>
            <h3>{job.role}</h3>
            <p>{job.company}</p>
            <ul className="points">{job.highlights.map(point => <li key={point}>{point}</li>)}</ul>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="wrap block">
      <SectionHeading tag="Career" title="Professional experience" />
      <Timeline />
      <h3 className="subheading">Workplace case studies</h3>
      <StudyCards items={workStudies} />
    </section>
  );
}
