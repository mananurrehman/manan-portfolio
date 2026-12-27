import { useEffect, useState } from "react";
import { Activity, ArrowDown, Check, Cloud, Database, GitBranch, HardDrive, Minus, Plus, RotateCcw, Server } from "lucide-react";
import { projects } from "../data/portfolioData";
import { environments, incident } from "../data/journey";
import SectionHeading from "./SectionHeading";

const events = [
  "StatefulSet ready · PostgreSQL attached to data PVC",
  "Pod deleted · claim retained · waiting for controller",
  "Creating replacement pod · waiting for volume",
  "Volume mounted · checking stored records",
  "Ready · existing records verified",
];
const records = ["Build image", "Publish release"];
const podStatus = ["Healthy","Pod removed","Creating pod","Attaching PVC","Healthy"];

function Kubernetes() {
  const [count, scale] = useState(2);
  const [phase, change] = useState(0);
  const [log, setLog] = useState([events[0]]);
  const busy = phase > 0 && phase < 4;
  const write = (msg:string) => setLog(lines=>[...lines.slice(-3),msg]);
  useEffect(()=>{
    if (!busy) return;
    const timer = setTimeout(()=>{
      change(phase+1);
      write(events[phase+1]);
    },1450);
    return ()=>clearTimeout(timer);
  },[busy,phase]);

  function resize(n:number) {
    scale(n);
    write(`backend · ${n}/${n} replicas ready · /api/health passed`);
  }
  return (
    <section className="wrap block" id="kubernetes">
      <SectionHeading tag="03 / Kubernetes · Minikube" title="What survives a pod failure?" />
      <p className="lead">Scale the API or replace the database pod in my three-tier task manager. This simulation runs in your browser with sample records.</p>
      <div className="lab panel">
        <div className="diagram">
          <div className="ingress"><GitBranch size={18}/>NGINX Ingress</div>
          <div className="branches">
            <div><code>/</code>
              <div className="workload"><strong>Frontend Service</strong><span>Deployment</span><b>React 18 · Nginx</b></div>
            </div>
            <div><code>/api</code>
              <div className="workload"><strong>Backend Service</strong><span>Deployment · {count} replicas</span>
                <b>Node.js 20 · Express</b>
                <div className="pods">{Array.from({length:count},(_,i)=><span key={i}>API {i+1}</span>)}</div>
              </div>
              <ArrowDown size={20}/>
              <div className={"workload database phase"+phase}>
                <strong>PostgreSQL 15</strong><span>StatefulSet</span>
                <b>{phase!==1 && <Database size={15}/>}{podStatus[phase]}</b>
              </div>
              <div className={"mount"+(phase===1||phase===2?" detached":"")}/>
              <div className="workload disk">
                <strong><HardDrive size={17}/>1Gi PVC</strong>
                <span>{phase===1 || phase===2 ? "Detached · data retained" : "Persistent records"}</span>
                {records.map(r=><small key={r}>{r}</small>)}
              </div>
            </div>
          </div>
        </div>
        <div className="controls">
          <div className="eyebrow">Cluster simulation</div>
          <h3>Scale backend</h3>
          <div className="counter">
            <button aria-label="Decrease replicas" disabled={count===1||busy} onClick={()=>resize(count-1)}><Minus/></button>
            <output>{count} replicas</output>
            <button aria-label="Increase replicas" disabled={count===5||busy} onClick={()=>resize(count+1)}><Plus/></button>
          </div>
          <button className="btn outline fault" disabled={busy} onClick={()=>{change(1);write(events[1]);}}>
            {busy ? "Replacing PostgreSQL…" : "Simulate pod failure"}
          </button>
          <button className="btn reset" onClick={()=>{scale(2);change(0);setLog([events[0]]);}}><RotateCcw size={16}/> Restore default state</button>
          <div className="terminal" role="log" aria-label="Simulated Kubernetes events">
            <code>$ kubectl get events</code>
            {log.map((line,i)=><div key={i}>› {line}</div>)}
          </div>
          <details>
            <summary>Inspect architecture</summary>
            <p>Ingress sends / to the frontend Service and /api directly to the backend Service. ConfigMaps supply settings and Secrets supply credentials. The wait-for-postgres init container gates API startup. Readiness probes check /api/health before routing traffic, and liveness probes detect stalled containers.</p>
            <p>The StatefulSet reuses its persistent volume claim when it replaces a pod. Deleting the claim itself is a different operation.</p>
          </details>
          <a className="repo" href={projects[0].github} target="_blank" rel="noreferrer">View Kubernetes repository ↗</a>
        </div>
      </div>
    </section>
  );
}

function Clouds() {
  const [provider,set] = useState(0);
  const active = environments[provider];
  return (
    <section className="light" id="cloud">
      <div className="wrap block">
        <SectionHeading tag="04 / Cloud infrastructure" title="Where the workload runs" />
        <div className="skill-switch">
          {environments.map((env,i)=><button key={env.name} aria-pressed={provider===i} onClick={()=>set(i)}>{env.name}</button>)}
        </div>
        <div aria-live="polite" className="cloud-map" key={active.name}>
          <div className="eyebrow">{active.level}</div>
          <p className="lead">{active.copy}</p>
          <ol className="cloud-path">{active.nodes.map((node,i)=>{
            const Icon=[GitBranch,Cloud,Server,Activity][i];
            return <li key={node}><Icon/>{node}</li>;
          })}</ol>
        </div>
      </div>
    </section>
  );
}

function Incident() {
  const [phase,set] = useState(0);
  const [title,description,log,action] = incident[phase];
  const failed = phase===1||phase===2;
  return (
    <section className="wrap block" id="monitoring">
      <SectionHeading tag="05 / Anonymized incident" title="Tests passed. The graph went quiet."/>
      <div className="incident panel">
        <div className="metrics">
          <div className="eyebrow">Grafana · simulated metrics</div>
          <svg viewBox="0 0 500 190" role="img" aria-label={phase===0?"Continuous data":phase===4?"Data resumed after an interruption":"Incoming data interrupted"}>
            {[20,60,100,140,180].map(y=><path key={y} d={`M0 ${y}H500`} stroke="#3a4c62" strokeDasharray="4 4"/>)}
            <g fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M0 119L18 106 35 127 51 55 69 86 89 75 114 109 144 89 156 94 175 47 193 66 207 65 224 89"/>
              {phase===0 && <path d="M224 89L240 110 262 88 280 112 297 79 317 99 340 83"/>}
              {(phase===0||phase===4) && <path d="M340 83L361 94 375 44 399 76 414 57 430 49 441 76 464 96 479 83 500 91"/>}
            </g>
            {phase!==0 && <g fill="#e9bf8c"><rect x="225" width={phase===4?114:275} y="18" height="162" opacity=".085"/><text x="236" y="105" fontSize="16">No samples</text></g>}
          </svg>
          <div className="data-path">Controller → Playwright agents <b className={failed?"broken":""}>{failed?"× localhost":phase>=3?"→ SSH tunnel → relay →":"→"}</b> InfluxDB → Grafana</div>
        </div>
        <div aria-live="polite">
          <h3>{phase===4&&<Check/>}{title}</h3>
          <p>{description}</p>
          <code>› {log}</code>
          <button className="btn primary" onClick={()=>set((phase+1)%incident.length)}>{action}</button>
        </div>
      </div>
    </section>
  );
}

export default function InfrastructureLab() {
  return <><Kubernetes/><Clouds/><Incident/></>;
}
