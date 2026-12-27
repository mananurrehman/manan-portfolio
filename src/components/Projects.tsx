import StudyCard from "./StudyCards";
import { projects, workStudies } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

const [cluster, metrics, hotel, finance, links] = projects;
const [browser, incident, azure] = workStudies;
const studies = [cluster, incident, browser, hotel, metrics, finance, links, azure];

export default function Projects() {
  return (
    <section className="wrap block" id="projects">
      <SectionHeading tag="Project archive" title="Engineering case studies"/>
      {studies.map((study,i)=>(
        <StudyCard key={study.title} study={study} index={i} professional={workStudies.includes(study)} />
      ))}
      <p className="upcoming"><code>In progress</code> Spring PetClinic · Angular, Spring Boot and PostgreSQL</p>
    </section>
  );
}
