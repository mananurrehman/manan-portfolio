import { ArrowDown, Github, Linkedin, Mail, MapPin, BriefcaseBusiness, ChevronsDown, FastForward, Play } from "lucide-react";
import { personalInfo as me } from "../data/portfolioData";
import LiveDemo from "./LiveDemo";
import Toolbelt from "./Toolbelt";
import { usePointerEffects } from "../usePointerEffects";
import "./motion.css";
import { CV } from "./Navbar";
import { useEffect, useRef } from "react";

export default function Hero({compact, toggle}: {compact:boolean; toggle:()=>void}) {
  usePointerEffects(compact);
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = hero.current!;
    const observer = new IntersectionObserver(([entry]) => section.classList.toggle("asleep", !entry.isIntersecting));
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  return (
    <section id="home" ref={hero}>
      <div className="hero wrap">
        <div className="intro">
          <div className="available">Open to opportunities</div>
          <h1>{me.name} <span>{me.title}</span></h1>
          <p>I build automated deployment pipelines, containerized applications and reliable cloud infrastructure.</p>
          <div className="meta"><span><BriefcaseBusiness/>1+ years of experience</span><span><MapPin/>{me.location}</span></div>
          <div className="actions">
            <a href="#projects" className="btn primary">Explore my work <ArrowDown size={18}/></a>
            <CV outline/>
          </div>
          <div className="socials">
            <a href={me.github} aria-label="GitHub" target="_blank" rel="noreferrer"><Github/></a>
            <a href={me.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin/></a>
            <a href={"mailto:" + me.email} aria-label="Email Manan"><Mail/></a>
          </div>
        </div>
        <LiveDemo compact={compact}/>
      </div>
      <div className="wrap journey-start">
        <a href="#pipeline"><ChevronsDown size={18}/> From commit to cloud</a>
        <Toolbelt compact={compact}/>
        <button onClick={toggle}>{compact ? <Play size={15}/> : <FastForward size={16}/>}{compact ? "Enable journey" : "Skip animations"}</button>
      </div>
    </section>
  );
}
