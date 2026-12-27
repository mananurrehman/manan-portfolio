import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import mark from "../assets/mark.svg";

const sections = ["Home", "About", "Experience", "Skills", "Projects"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const links = [...sections, "Contact"];
    const update = () => {
      const current = links.filter(label => {
        const section = document.getElementById(label.toLowerCase());
        return section && section.getBoundingClientRect().top <= 130;
      });
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(atBottom ? "Contact" : current[current.length - 1] ?? "Home");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className="navbar" onKeyDown={e => {
      if (open && e.key === "Escape") {
        setOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    }} onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
    }}>
      <div className="wrap nav-inner">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <img src={mark} alt="" width="34" height="34" />
          Manan<span>.</span>
        </a>
        <button className="menu" id="menu-toggle" aria-label="Toggle navigation"
          onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="navigation">
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" className={open ? "open" : ""} aria-label="Main">
          {sections.map(label => (
            <a key={label} href={"#" + label.toLowerCase()} onClick={() => setOpen(false)}
              aria-current={active === label ? "location" : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <a href="#contact" aria-current={active === "Contact" ? "location" : undefined} className="btn dark" onClick={() => setOpen(false)}>Let's talk <ArrowUpRight size={17} /></a>
      </div>
    </header>
  );
}
