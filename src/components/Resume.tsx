import { ArrowLeft, Printer } from "lucide-react";
import { personalInfo as me, education, projects, certifications } from "../data/portfolioData";
import { Timeline } from "./Experience";
import ThemeButton from "./ThemeButton";
import { CV } from "./Navbar";

export default function Resume() {
  return (
    <main className="resume">
      <div className="resume-actions">
        <a href="./" className="btn outline"><ArrowLeft size={16}/>Portfolio</a>
        <ThemeButton/>
        <CV outline/>
        <button className="btn dark" onClick={() => window.print()}><Printer size={16}/>Print profile</button>
      </div>
      <h1>{me.name}</h1>
      <p className="role">{me.title}</p>
      <div className="resume-links">
        <a href={"mailto:" + me.email}>{me.email}</a><span>{me.phone}</span><span>{me.location}</span>
        <a href={me.github}>GitHub</a><a href={me.linkedin}>LinkedIn</a>
      </div>
      <p>{me.summary}</p>
      <h2>Professional experience</h2>
      <Timeline />
      <h2>Technical skills</h2>
      <p><strong>Delivery & infrastructure</strong> · Azure DevOps, Azure VMs, Jenkins, GitHub Actions, Docker Compose, Kubernetes, AWS EC2, Oracle Cloud, Ubuntu and SSH.</p>
      <p><strong>Automation & monitoring</strong> · Bash, Python, YAML, Playwright, Prometheus, Grafana, InfluxDB, SonarQube and Trivy.</p>
      <h2>Selected projects</h2>
      {projects.slice(0, 3).map(project => (
        <p key={project.title}><strong>{project.github ? <a href={project.github}>{project.title}</a> : project.title}</strong> · {project.summary}</p>
      ))}
      <h2>Education & training</h2>
      <p><strong>{education.degree}</strong> · {education.university} · {education.years} · CGPA {education.cgpa}</p>
      <p>{certifications.map(c => c.name).join(" · ")}</p>
    </main>
  );
}
