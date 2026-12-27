import { PawPrint } from "lucide-react";
import { projects } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";
import { StudyCards } from "./StudyCards";
import Pipeline from "./Pipeline";

export default function Projects() {
  return (
    <section className="wrap block" id="projects">
      <SectionHeading tag="Portfolio" title="Selected projects" />
      <StudyCards items={projects}>
        <article className="project upcoming">
          <div className="project-art"><PawPrint aria-hidden="true" /></div>
          <div className="project-copy">
            <span className="category">In progress</span>
            <h3>Spring PetClinic</h3>
            <p>I'm working on a deployment for the PetClinic application, with an Angular frontend, a Spring Boot API and PostgreSQL.</p>
            <div className="tags"><span>Angular</span><span>Spring Boot</span><span>PostgreSQL</span></div>
          </div>
        </article>
      </StudyCards>
      <Pipeline />
    </section>
  );
}
