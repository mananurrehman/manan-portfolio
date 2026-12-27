import { ArrowDownRight, Github, Linkedin, FileText, MapPin } from "lucide-react";
import { personalInfo as me } from "../data/portfolioData";
import Infrastructure from "./Infrastructure";
import aws from "../assets/amazonwebservices-original.svg";
import docker from "../assets/docker-original.svg";
import kubernetes from "../assets/kubernetes-original.svg";
import jenkins from "../assets/jenkins-original.svg";
import azure from "../assets/azuredevops-original.svg";
import linux from "../assets/linux-original.svg";
import python from "../assets/python-original.svg";

const tools = [
  ["Docker", docker], ["Kubernetes", kubernetes], ["Jenkins", jenkins],
  ["AWS", aws], ["Linux", linux], ["Azure DevOps", azure], ["Python", python]
];

export default function Hero() {
  return (
    <section id="home">
      <div className="hero wrap">
        <div className="intro">
          <div className="available">Open to opportunities</div>
          <h1>{me.name}<span>{me.title}</span></h1>
          <p>{me.summary}</p>
          <div className="actions">
            <a href="#projects" className="btn primary">View projects <ArrowDownRight size={19} /></a>
            <a href="?resume" className="btn outline"><FileText size={18} /> View résumé</a>
          </div>
          <div className="socials">
            <a href={me.github} aria-label="GitHub" title="GitHub" target="_blank" rel="noreferrer"><Github /></a>
            <a href={me.linkedin} aria-label="LinkedIn" title="LinkedIn" target="_blank" rel="noreferrer"><Linkedin /></a>
            <span><MapPin size={16} />{me.location}</span>
          </div>
        </div>
        <Infrastructure />
      </div>
      <div className="tool-band">
        <div className="wrap tools">
          <h2>Tech stack</h2>
          {tools.map(([name, icon]) => (
            <div key={name}><img src={icon} alt="" width="32" height="32" />{name}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
