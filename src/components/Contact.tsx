import { ArrowUpRight, Github, Linkedin, Mail, Phone } from "lucide-react";
import { personalInfo as me } from "../data/portfolioData";

export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap block split">
        <div>
          <div className="eyebrow">Contact</div>
          <h2>Let's talk<span>.</span></h2>
          <p>{me.availability}</p>
        </div>
        <div className="contacts">
          <a href={"mailto:" + me.email}><Mail />{me.email}<ArrowUpRight /></a>
          <a href={"tel:" + me.phone.replace(/ /g, "")}><Phone />{me.phone}<ArrowUpRight /></a>
          <a href={me.github} target="_blank" rel="noreferrer"><Github />GitHub<ArrowUpRight /></a>
          <a href={me.linkedin} target="_blank" rel="noreferrer"><Linkedin />LinkedIn<ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
