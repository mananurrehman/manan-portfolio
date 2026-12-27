import "./infrastructure.css";
import { useState, useEffect, type CSSProperties } from "react";
import { layers } from "../data/journey";
import { useProgress } from "../useProgress";

const limit = (n:number) => Math.max(0,Math.min(1,n));
function Box({copy = 0, active}: {copy?: number; active?:number}) {
  return (
    <div className={"freight copy" + copy} aria-hidden="true">
      <div className="side right-wall"><b>MANAN / APP</b></div>
      <div className="side left-wall"/>
      <div className="side ceiling"/>
      <div className="side floor"/>
      <div className="side rear"/>
      {!copy && layers.map(([name],i) => (
        <div className={active===i?"slab selected":"slab"} style={{"--level":i} as CSSProperties} key={name}>
          <b>0{i+1} &nbsp; {name}</b>
        </div>
      ))}
      <div className="door left-door"><i/><i/><b>MR 01<br/>APP</b></div>
      <div className="door right-door"><i/><i/><b>01<br/>▥▥</b></div>
    </div>
  );
}

export default function Container({compact}: {compact:boolean}) {
  const {section,progress} = useProgress(compact);
  const [choice,select] = useState<number>();
  const step = Math.floor(progress * 26);
  useEffect(()=>select(undefined),[step]);
  const t = choice === undefined ? (compact ? .5 : progress) : .5;
  const open = limit((t-.11)*7) - limit((t-.76)*8);
  const spread = limit((t-.23)*10) - limit((t-.68)*12);
  const copies = limit((t-.86)*7.5);
  const index = choice ?? Math.min(5, Math.floor(limit((t-.3)/.38)*6));
  const style = {
    "--turn": (-52 + 30*limit(t*4) + 16*spread - 16*copies)+"deg",
    "--swing": -123*open+"deg", "--spread":spread, "--open":open, "--copies":copies,
  } as CSSProperties;
  return (
    <section className="chapter docker" ref={section} id="containers">
      <div className="sticky wrap">
        <div className="eyebrow">02 / Docker &amp; Compose</div>
        <h2>Inside the container<span>.</span></h2>
        <div className="exploded">
          <div className={copies>0?"dock multiple":"dock"} style={style}>
            <div className="perspective">
              <Box copy={1}/><Box copy={2}/><Box active={index}/>
            </div>
            <span className="mono">{choice !== undefined || compact ? "Layer inspection" : t < .23 ? "Image ready" : t < .7 ? "Exploded view" : t < .9 ? "Reassembling" : "Compose services"}</span>
          </div>
          <div>
            <p>I package applications and Playwright browser environments with Docker. Explore the build and runtime components below.</p>
            <div className="layer-list">
              {layers.map(([name,info],i)=><button key={name} aria-pressed={index===i} onClick={()=>select(i)}>
                <span>0{i+1}</span>{name}{index===i && <small>{info}</small>}
              </button>)}
            </div>
          </div>
        </div>
        <a className="next" href="#kubernetes">Deploy to Kubernetes ↓</a>
      </div>
    </section>
  );
}
