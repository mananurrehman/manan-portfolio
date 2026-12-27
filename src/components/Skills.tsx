import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { skills, additionalSkills } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  const [active, setActive] = useState(0);
  return (
    <section id="skills" className="light">
      <div className="wrap block">
        <SectionHeading tag="Skills" title="Tools & technologies" />
        <div className="skill-switch" role="group" aria-label="Skill categories">
          {skills.map(({label}, i) => (
            <button key={label} aria-pressed={active === i} aria-controls="skill-list" onClick={() => setActive(i)}>
              {label}
            </button>
          ))}
        </div>
        <div className="skill-grid" id="skill-list">
          {skills[active].groups.map(([title, description]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <div className="skill-links">
          {active===0 && <><a href="#cloud">Azure deployments ↗</a><a href="#monitoring">Grafana incident ↗</a></>}
          {active===1 && <><a href="#kubernetes">Kubernetes recovery ↗</a><a href="#pipeline">CI/CD walkthrough ↗</a></>}
        </div>
        <details>
          <summary>Development background & other tools <ChevronDown size={20}/></summary>
          {additionalSkills.map(([label, description]) => (
            <p key={label}><strong>{label}</strong> · {description}</p>
          ))}
        </details>
      </div>
    </section>
  );
}
