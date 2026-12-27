import { GraduationCap, Award } from "lucide-react";
import { certifications, education } from "../data/portfolioData";

export default function Education() {
  return (
    <section id="education" className="light education">
      <div className="wrap split">
        <div>
          <h2><GraduationCap/>Education</h2>
          <h3>{education.degree}</h3>
          <p>{education.university}</p>
          <p>{education.years} · CGPA {education.cgpa}</p>
        </div>
        <div>
          <h2><Award/>Certifications &amp; training</h2>
          <ul>{certifications.map(c => <li key={c.name}>{c.name}<span>{c.provider}</span></li>)}</ul>
        </div>
      </div>
    </section>
  );
}
