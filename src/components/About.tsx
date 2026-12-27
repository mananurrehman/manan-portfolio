import SectionHeading from "./SectionHeading";
import { personalInfo } from "../data/portfolioData";

export default function About() {
  return (
    <section id="about">
      <div className="wrap block split">
        <SectionHeading tag="About me" title="From code to deployment" />
        <div className="bio">
          <p>I'm a DevOps engineer based in {personalInfo.location}, with over a year of combined experience in software delivery and Linux administration. I work remotely for a US-based software company.</p>
          <p>My day-to-day work includes building Azure DevOps pipelines, packaging browser environments for QA and tracing deployment failures across Linux servers, containers and SSH connections.</p>
          <p>In my own projects, I test how applications behave when infrastructure changes. I've replaced a PostgreSQL pod to verify data recovery, scaled an API on Kubernetes and built dashboards for container workloads on Oracle Cloud.</p>
        </div>
      </div>
    </section>
  );
}
