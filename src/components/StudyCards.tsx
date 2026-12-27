import { useRef, useState } from "react";
import { ArrowUpRight, ArrowRight, Github, X } from "lucide-react";
import type { CaseStudy } from "../data/portfolioData";
import ProjectArt from "./ProjectArt";

function Architecture({ nodes }: { nodes: string[] }) {
  return (
    <ol className="architecture" aria-label="Architecture overview">
      {nodes.map((node, i) => (
        <li key={node}>
          {i > 0 && <ArrowRight size={17} aria-hidden="true"/>}
          <span>{node}</span>
        </li>
      ))}
    </ol>
  );
}

function Details({ study }: { study: CaseStudy }) {
  return (
    <>
      <div className="eyebrow">{study.category}</div>
      <h3>{study.title}</h3>
      <p>{study.challenge}</p>
      <Architecture nodes={study.architecture} />
      <h4>Implementation</h4>
      <ul className="points">
        {study.implementation.map(point => <li key={point}>{point}</li>)}
      </ul>
      <h4>Result</h4>
      <p>{study.result}</p>
      <div className="tags">{study.tech.map(tool => <span key={tool}>{tool}</span>)}</div>
      {study.github && (
        <a href={study.github} className="btn dark" target="_blank" rel="noreferrer">
          <Github size={18} /> View repository <ArrowUpRight size={17} />
        </a>
      )}
    </>
  );
}

export function StudyCards({ items, children }: { items: CaseStudy[]; children?: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<CaseStudy>();
  return (
    <div className="project-grid">
      {items.map(study => (
        <article className="project" key={study.title}>
          {study.art ? <ProjectArt type={study.art} /> : <Architecture nodes={study.architecture} />}
          <div className="project-copy">
            <span className="category">{study.category}</span>
            <h3>{study.title}</h3>
            <p>{study.summary}</p>
            <div className="tags">{study.tech.slice(0, 3).map(tool => <span key={tool}>{tool}</span>)}</div>
            <div className="card-links">
              <button aria-label={"View details for " + study.title} onClick={() => {
                setSelected(study);
                dialog.current?.showModal();
                dialog.current?.scrollTo(0, 0);
              }}>
                View details <ArrowUpRight size={17} />
              </button>
              {study.github && <a href={study.github} aria-label={study.title + " on GitHub"} target="_blank" rel="noreferrer">
                <Github size={20} />
              </a>}
            </div>
          </div>
        </article>
      ))}
      {children}
      <dialog ref={dialog} aria-label={selected?.title ?? "Case study"} onClick={event => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}>
        <div className="detail">
          <button className="close" aria-label="Close details" onClick={() => dialog.current?.close()}><X size={20}/></button>
          {selected && <Details study={selected} />}
        </div>
      </dialog>
    </div>
  );
}
