import type { CaseStudy } from "../data/portfolioData";

export default function ProjectArt({study, splitRoutes}: {study:CaseStudy; splitRoutes:boolean}) {
  return (
    <ol className={"architecture"+(splitRoutes?" routes":"")} aria-label="Architecture overview">
      {study.architecture.map(node=><li key={node}>{node}</li>)}
    </ol>
  );
}
