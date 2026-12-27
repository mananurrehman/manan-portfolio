import ThemeButton from "./ThemeButton";
import { cn } from "../utils/cn";
import { personalInfo } from "../data/portfolioData";
import { useState, useEffect } from "react";
import { Menu, X, Download } from "lucide-react";

const sections = ["About", "Experience", "Projects", "Skills", "Contact"];

export function CV({outline = false}: {outline?: boolean}) {
  return <a href={personalInfo.cvUrl} className={"btn " + (outline ? "outline" : "primary")} download>
    <Download size={17}/> Download CV
  </a>;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    function update() {
      const links = sections.filter(s => (document.getElementById(s.toLowerCase())?.getBoundingClientRect().top ?? Infinity) <= 130);
      setScrolled(window.scrollY > 12);
      setActive(window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2 ? "Contact" : links.pop() ?? "");
    }
    update();
    window.addEventListener("scroll", update, {passive:true});
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header className={cn("navbar", scrolled && "scrolled")} onKeyDown={e => {
      if (open && e.key === "Escape") {
        setOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <a className="skip" href="#about">Skip to professional profile</a>
      <div className="wrap nav-inner">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <img src="/mark.svg" alt="" width="33" height="36" />Manan<span>.</span>
        </a>
        <button className="menu" id="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="navigation">
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" className={open ? "open" : ""} aria-label="Main">
          {sections.map(label => (
            <a key={label} href={"#" + label.toLowerCase()} onClick={() => setOpen(false)} aria-current={active === label ? "location" : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-options"><ThemeButton/><CV outline/></div>
      </div>
    </header>
  );
}
