import { Github, Linkedin, Mail } from "lucide-react";
import { personalInfo as me } from "../data/portfolioData";
import Infrastructure from "./Infrastructure";
import { CV } from "./Navbar";
export default function Contact() {
  return (
    <section id="contact" className="wrap block contact">
      <div>
        <div className="eyebrow">Delivery complete</div>
        <h2>Let's build something reliable together<span>.</span></h2>
        <p>I'm open to full-time DevOps and Cloud Engineering roles, projects and collaborations, including remote work and relocation.</p>
        <div className="actions">
          <a href={"mailto:" + me.email} className="btn primary"><Mail size={17}/>Send email</a><CV outline/>
        </div>
        <div className="connect">
          <a href={me.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/>Connect on LinkedIn</a>
          <a href={me.github} target="_blank" rel="noreferrer"><Github size={17}/>View GitHub</a>
          <a href={"mailto:" + me.email}>{me.email}</a>
          <a href={"tel:" + me.phone.replace(/ /g,"")}>{me.phone}</a>
          <a href={me.cvUrl} target="_blank" rel="noreferrer">View CV</a>
          <a href="?resume">Printable profile</a>
        </div>
      </div>
      <Infrastructure complete/>
    </section>
  );
}
