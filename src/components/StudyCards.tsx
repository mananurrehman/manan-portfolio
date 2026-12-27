import { ArrowUpRight, Github } from "lucide-react";
import type { CaseStudy } from "../data/portfolioData";
import ProjectArt from "./ProjectArt";

export default function StudyCard({study, index, professional}: {study:CaseStudy; index:number; professional:boolean}) {
  return (
    <details className="study" id={"study-"+index}>
      <summary>
        <code>0{index+1}</code><span>{study.title}<small>{study.category}{professional && " · Anonymized"}</small></span>
        <ArrowUpRight/>
      </summary>
      <div className="study-body">
        <div>
          <h3>Problem</h3><p>{study.challenge}</p>
          <ProjectArt study={study} splitRoutes={index===0}/>
          {index===0 && <a className="repo" href="#kubernetes">Try the recovery simulation ↑</a>}
          {index===1 && <a className="repo" href="#monitoring">Explore the incident ↑</a>}
        </div>
        <div>
          <h3>Implementation</h3>
          <ul className="points">{study.implementation.map(line=><li key={line}>{line}</li>)}</ul>
          <h3>Outcome</h3><p>{study.result}</p>
          <div className="tags">{study.tech.map(t=><span key={t}>{t}</span>)}</div>
          {study.github && <a className="btn outline" target="_blank" rel="noreferrer" href={study.github}><Github size={17}/> View repository</a>}
        </div>
      </div>
    </details>
  );
}
