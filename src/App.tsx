import { lazy, Suspense, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Resume from "./components/Resume";
import Pipeline from "./components/Pipeline";
import InfrastructureLab from "./components/InfrastructureLab";

import "./journey.css";

const Container = lazy(() => import("./components/Container").catch(() => ({
  default: () => <section className="wrap block" id="containers"><h2>Docker &amp; Compose</h2><p>I use multi-stage builds, service networks, volumes and health checks for browser testing environments and deployment automation.</p><a href="#kubernetes">Continue to Kubernetes ↓</a></section>
})));

function Portfolio() {
  const [compact, setCompact] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setCompact(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return (
    <div className={compact ? "compact" : ""}>
      <Navbar />
      <main>
        <Hero compact={compact} toggle={() => setCompact(!compact)} />
        <Pipeline compact={compact} />
        <Suspense fallback={<section id="containers" className="chapter docker" aria-label="Container layers"/>}><Container compact={compact} /></Suspense>
        <InfrastructureLab />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return new URLSearchParams(location.search).has("resume") ? <Resume /> : <Portfolio />;
}
