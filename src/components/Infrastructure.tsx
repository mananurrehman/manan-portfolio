import { useId } from "react";
import { Activity, Boxes, CloudUpload } from "lucide-react";

const runs = [
  {
    context: "Docker",
    command: "docker build -t backend:v1 .",
    output: "Packaging the Node.js API",
    checks: ["Dependencies installed", "Image built"],
  },
  {
    context: "Minikube",
    command: "kubectl scale deploy/backend \\",
    output: "-n taskmanager --replicas=3",
    checks: ["3/3 pods ready", "/api/health passed"],
  },
  {
    context: "Health",
    command: "kubectl get pods -n taskmanager",
    output: "Checking workload status",
    checks: ["Backend ready", "PostgreSQL running"],
  },
];

function TerminalRun({phase}: {phase:number}) {
  const run = runs[phase];
  return (
    <g key={phase} className="terminal-run" fontSize="17">
      <text x="36" y="80" fill="#82d6ff">~/3-tier-k8s-app <tspan fill="#aebfe5">· {run.context}</tspan></text>
      <text className="command" x="36" y="116"><tspan fill="#b99dff">$ </tspan>{run.command}</text>
      <text className="output" x="56" y="144" fill="#a2c7ff">{run.output}</text>
      {run.checks.map((label,i)=><text className={"result result-"+i} key={label} x="36" y={190+i*33}>
        <tspan fill="#5cebad">✓ </tspan>{label}
      </text>)}
      {phase===2
        ? <path className="health-trace" d="M36 258h26l10-9 12 15 15-27 12 17h25l10-10 14 19 13-26 11 20h43" stroke="#6adbd8" strokeWidth="3" fill="none" pathLength="1"/>
        : <rect className="caret" x="36" y="244" width="10" height="18" fill="#7bd5ff"/>}
    </g>
  );
}

const tracks = [
  "M256 368L80 334L-30 399", "M363 462L263 530L57 491L-32 549",
  "M491 490L621 514L758 420", "M586 414L669 430L801 341",
  "M521 459L660 486L792 395", "M596 350L706 371L753 340",
  "M151 385L41 364L-10 398", "M335 491L250 550L342 568",
];
const checks = ["Build completed", "Security checks passed", "Containers deployed", "Services healthy", "Monitoring active"];

function Keys() {
  return (
    <g transform="matrix(1 .19 -1.4 1 209 355)">
      {Array.from({length: 5}, (_, row) => (
        <g key={row} transform={`translate(0 ${row*13})`}>
          {Array.from({length: 14}, (_, col) => {
            if (row === 4 && col > 3 && col < 10) return null;
            const space = row === 4 && col === 3;
            return <g key={col} transform={`translate(${col*28} 0)`}>
              <rect width={space ? 193 : 25} height="11" rx="2" fill="#02060e" stroke="#58718b" strokeWidth=".7"/>
              <rect width={space ? 193 : 25} height="10" rx="2" y="-1" fill="#111b29" stroke="#334157"/>
              {!space && <path d="M10 3h5m-5 2h3" stroke={col === 13 ? "var(--accent)" : "#879cb1"} strokeWidth=".8"/>}
            </g>
          })}
        </g>
      ))}
      <rect x="119" y="68" width="156" height="35" rx="4" fill="#283747" stroke="#8195ac" strokeWidth=".8"/>
    </g>
  );
}

export default function Infrastructure({ complete = false, phase = 0 }: { complete?: boolean; phase?: number }) {
  const uid = useId().replace(/[^a-z0-9]/gi, "");
  const Glyph = [Boxes, CloudUpload, Activity][phase];
  const paint = (key: string) => `url(#${uid}${key})`;
  return (
    <svg className="workstation" viewBox="0 0 760 600" role="img" aria-label={complete ? "Deployment successful. " + checks.join(". ") : "Simulated delivery of Manan’s three-tier app. Docker builds the API, Kubernetes scales to three replicas, and health checks verify the workloads."}>
      <defs>
        <filter id={uid+"shadow"} x="-30%" y="-50%" width="160%" height="200%"><feGaussianBlur stdDeviation="20"/></filter>
        <linearGradient id={uid+"body"} x2="1" y2=".4">
          {["#9bb8d2","#304050","#0e1622","#39495c","#738ba2","#192431"].map((color,i) => <stop key={color} offset={i/5} stopColor={color}/>)}
        </linearGradient>
        <linearGradient id={uid+"panel"} x2=".9" y2="1">
          <stop stopColor="#182846"/><stop offset=".65" stopColor="#0a1630"/><stop offset="1" stopColor="#112e5e"/>
        </linearGradient>
        <linearGradient id={uid+"glass"} x2=".85" y2="1">
          <stop stopColor="#91ceff" stopOpacity=".9"/><stop offset=".48" stopColor="#5876ff" stopOpacity=".7"/><stop offset="1" stopColor="#4832c8" stopOpacity=".7"/>
        </linearGradient>
        <radialGradient id={uid+"aura"}><stop stopColor="var(--core)" stopOpacity=".46"/><stop offset="1" stopColor="#6284ff" stopOpacity="0"/></radialGradient>
        <pattern id={uid+"mesh"} patternUnits="userSpaceOnUse" width="100" height="44">
          <path d="M0 0L100 44M100 0L0 44" stroke="#648caf" strokeWidth=".65" opacity=".37"/>
        </pattern>
        <radialGradient id={uid+"fade"}><stop offset=".45" stopColor="white"/><stop offset="1" stopColor="black"/></radialGradient>
        <mask id={uid+"floor"}><ellipse cx="437" cy="416" rx="510" ry="238" fill={paint("fade")}/></mask>
      </defs>
      <ellipse cx="442" cy="337" rx="391" ry="282" fill={paint("aura")} opacity=".35"/>
      <rect width="900" height="670" x="-65" fill={paint("mesh")} mask={paint("floor")}/>
      <g fill="none" strokeLinecap="round">
        {tracks.map((d,i) => <g key={d}>
          <path stroke="var(--trace)" d={d}/>
          <path className="packet" stroke="var(--signal)" strokeWidth="2.2" strokeDasharray="16 210" d={d} style={{animationDelay: -i*.62+"s"}}/>
        </g>)}
      </g>
      {Array.from({length: 56},(_,i)=><circle key={i} cx={(i*377)%750} cy={75+(i*i*29)%436} r={i%5===0?2:1} fill="var(--signal)" opacity={.18+(i%4)*.15}/>)}
      <ellipse cx="343" cy="440" rx="338" ry="134" fill="#0d1521" opacity="var(--underlay)" filter={paint("shadow")}/>
      <g transform="matrix(1 .19 -.13 1 223 31)">
        <rect x="5" y="-3" width="452" height="318" rx="15" fill={paint("body")} stroke="#92a9bc"/>
        <rect width="452" height="318" rx="15" fill="#06090e" stroke="#627488" strokeWidth="2"/>
        <rect x="12" y="13" width="428" height="284" rx="6" fill={paint("panel")} stroke="#24354a"/>
        <circle cx="226" cy="7" r="2" fill="#34425b"/>
        {["#df9d95","#e2c58f","#89c7a5"].map((c,i)=><circle key={c} cx={32+i*16} cy="32" r="4.6" fill={c}/>)}
        <path d="M12 50H440" stroke="#33425a"/>
        <g fontFamily="Mono,monospace" fontSize="16" fill="#e5efff">
          <text x="173" y="36" fontSize="13" fill="#a0afc8">manan@devops</text>
          {complete ? <>
            {checks.map((label,i)=><text key={label} x="37" y={82+i*31}><tspan fill="#5cebad">✓ </tspan>{label}</text>)}
            <text x="37" y="258" fill="#82d6ff" fontSize="20">Deployment successful.</text>
          </> : <TerminalRun phase={phase}/>}
        </g>
      </g>
      <path d="M181 347L635 433L481 548Q475 553 460 550L31 468Q23 465 23 453Z" fill={paint("body")} stroke="#8497af"/>
      <path d="M181 347L635 433L480 540Q476 544 461 541L24 457Q20 455 27 451Z" fill={paint("body")} stroke="#9eafc6"/>
      <path d="M181 347L635 433L480 540L24 455Z" fill="#162438" opacity=".54"/>
      <Keys/>
      <path d="M199 491l92 17 -7 3 -83 -16Z" fill="#0c1723"/>
      <path d="M494 535l117 -81" stroke="#5d99ff" strokeWidth="1.6"/>
      <path d="M535 508l18 -12m7 -5 18 -12" stroke="#040a12" strokeWidth="3"/>
      {!complete && <g className="commit-origin">
        <ellipse cx="541" cy="450" rx="169" ry="78" fill={paint("aura")}/>
        <g className="commit">
          <circle cx="541" cy="326" r="171" fill={paint("aura")}/>
          {Array.from({length:15},(_,i)=><path key={i} d={`M${472+i*10} 345v${54+(i*19)%65}`} stroke="#8acfff" opacity={i%3===0?.62:.17} />)}
          <g stroke="#c5e4ff" strokeWidth="2" strokeLinejoin="round">
            <path d="M468 296L542 256L616 296L542 337Z" fill="var(--core)"/>
            <path d="M468 296L542 337V420L468 378Z" fill={paint("glass")}/>
            <path d="M616 296L542 337V420L616 378Z" fill="#3b34c9" fillOpacity=".86"/>
            <path d="M468 378L542 338L616 378M542 256V338" strokeDasharray="3 5" fill="none" opacity=".5"/>
            <path d="M478 296L542 262L606 296L542 331Z" fill="none" opacity=".56"/>
          </g>
          <g transform="matrix(1 .55 0 1 480 318)">
            <Glyph className="cube-glyph" key={phase} color="white" size={50} strokeWidth={2.2}/>
          </g>
          <path d="M565 340l28 -15m-28 28 19 -10m-19 23 28 -15" stroke="#aacbff" strokeWidth="3"/>
        </g>
      </g>}
    </svg>
  );
}
