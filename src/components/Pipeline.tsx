import { useEffect, useState } from "react";
import { GitCommitHorizontal, Workflow, FlaskConical, ShieldCheck, Container, CloudUpload, Activity, Check } from "lucide-react";
import { stages } from "../data/journey";
import { useProgress } from "../useProgress";

const icons = [GitCommitHorizontal, Workflow, FlaskConical, ShieldCheck, Container, CloudUpload, Activity];

export default function Pipeline({compact}: {compact:boolean}) {
  const {section, progress} = useProgress(compact);
  const [choice, select] = useState<number>();
  const step = Math.min(7, Math.floor(progress * 7.5));
  useEffect(() => select(undefined), [step]);
  const current = choice ?? step;
  const fraction = progress * 7.5 - step;
  const [title, tools, copy] = stages[Math.min(current,6)];

  // The same commit exits the workstation and lands on the source-control node.
  useEffect(() => {
    if (compact || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const origin = document.querySelector<SVGGElement>(".commit-origin")!;
    const goal = section.current!.querySelector(".stage-icon")!;
    const laptop = origin.ownerSVGElement!;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = laptop.getBoundingClientRect();
      const end = goal.getBoundingClientRect();
      const t = Math.min(1, Math.max(0, window.scrollY / Math.max(1, end.top + window.scrollY - innerHeight*.52)));
      const scale = box.width / 760;
      const x = (end.left + end.width/2 - box.left) / scale - 542;
      const y = (end.top + end.height/2 - box.top) / scale - 338;
      origin.style.transform = `translate(${x*t*t}px,${y*t}px) scale(${1-.82*t})`;
      origin.style.opacity = String(Math.min(1, (1-t)*9));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) window.addEventListener("scroll", schedule, {passive:true});
      else window.removeEventListener("scroll", schedule);
      schedule();
    });
    observer.observe(section.current!);
    window.addEventListener("resize", schedule);
    update();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      origin.removeAttribute("style");
    };
  }, [compact,section]);

  return (
    <section ref={section} id="pipeline" className="chapter pipeline">
      <div className="sticky wrap">
        <div className="eyebrow">01 / Illustrative CI/CD pipeline</div>
        <h2>From commit to cloud<span>.</span></h2>
        <p>Follow one change through delivery, or select any stage to inspect it.</p>
        <div className="stages">
          {!compact && choice===undefined && step<6 && (
            <i aria-hidden="true" className="traveler" style={{left: (step + .5 + fraction)*100/7+"%", opacity: Math.min(1,fraction*4,(1-fraction)*4)}}/>
          )}
          {stages.map(([name],i)=>{
            const Icon = current > i ? Check : icons[i];
            return <button className={i < current ? "passed" : ""} key={name} onClick={()=>select(i)} aria-pressed={current===i}>
              <span className="stage-icon"><Icon/></span><span>{name}</span>
            </button>;
          })}
        </div>
        <div className="stage-detail" aria-live="polite">
          <div><code>0{Math.min(current+1,7)} / 07</code>
            <h3>{current===7 ? "Delivery successful" : title}</h3>
            <small>{tools}</small>
          </div>
          <p>{current===7 ? "All seven stages passed in this simulation. Explore the container that carries the release." : copy}</p>
          <button className="btn outline" onClick={()=>select(current===7?0:current+1)}>{current===7?"Replay":current===6?"Finish":"Next stage"}</button>
        </div>
        <a href="#containers" className="next">Inside the container ↓</a>
      </div>
    </section>
  );
}
