import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import aws from "../assets/amazonwebservices-original.svg";
import jenkins from "../assets/jenkins-original.svg";
import kubernetes from "../assets/kubernetes-original.svg";
import "./infrastructure.css";

// All platforms share the same projection and rounded corners.
const lid = "M-131 -6 L-12 -66 Q0 -72 12 -66 L131 -6 Q143 0 131 6 L12 66 Q0 72 -12 66 L-131 6 Q-143 0 -131 -6Z";
const edge = "M-137 0V28 Q-137 32 -131 35 L-12 95 Q0 101 12 95 L131 35 Q137 32 137 28 V0Z";

function Definitions() {
  return (
    <defs>
      <linearGradient id="shell" x2="0.85" y2="1">
        <stop stopColor="white"/><stop offset=".75" stopColor="#f3f5f8"/><stop offset="1" stopColor="#e2e5eb"/>
      </linearGradient>
      <linearGradient id="steel">
        <stop stopColor="#d1d5dc"/><stop offset=".46" stopColor="#f6f6f7"/>
        <stop offset=".53" stopColor="#b6bbc4"/><stop offset="1" stopColor="#e3e6eb"/>
      </linearGradient>
      <linearGradient id="rack">
        <stop stopColor="#252830"/><stop offset=".46" stopColor="#41454f"/>
        <stop offset=".5" stopColor="#242830"/><stop offset=".55" stopColor="#101219"/>
        <stop offset="1" stopColor="#292d37"/>
      </linearGradient>
      <linearGradient id="hot">
        <stop stopColor="#ff661c"/><stop offset=".46" stopColor="#ff983e"/>
        <stop offset=".53" stopColor="#ec4208"/><stop offset="1" stopColor="#ff641f"/>
      </linearGradient>
      <linearGradient id="water" x2="0" y2="1">
        <stop stopColor="#209cff"/><stop offset="1" stopColor="#056be4"/>
      </linearGradient>
      <filter id="ambient" x="-70%" y="-100%" width="240%" height="350%">
        <feGaussianBlur stdDeviation="13"/>
      </filter>
      <filter id="soft" x="-50%" y="-100%" width="200%" height="300%">
        <feGaussianBlur stdDeviation="5"/>
      </filter>
      <path id="cloud" d="M-46 0C-87 0 -89 -54 -55 -59C-52 -99 4 -110 21 -73C44 -81 59 -65 59 -46C92 -35 79 0 54 0Z"/>
      <path id="whale" d="M-65 -34H36Q46 -34 50 -38Q44 -52 51 -63Q62 -57 64 -46Q76 -48 83 -43Q76 -30 61 -31Q41 6 -11 6Q-62 6 -65 -34Z"/>
    </defs>
  );
}

function Platform({ server = false, top = false }) {
  return (
    <g>
      <path d={edge} fill={server ? "url(#rack)" : "url(#steel)"} stroke={server ? "#191c24" : "#b4b9c1"} />
      <path d={lid} fill={server && !top ? "#414550" : "url(#shell)"} stroke={server && !top ? "#666a72" : "#c6c9cf"} />
      {(!server || top) && <>
        <path d={lid} fill="none" stroke="white" strokeWidth="3" transform="scale(.978)"/>
        <path d={lid} fill="none" stroke="#cbd0d9" strokeWidth="1.4" transform="scale(.88)"/>
      </>}
      {server ? (
        <>
          <g transform="translate(-121 27) skewY(26.6)">
            <rect y="-8" width="93" height="16" rx="4" fill="#17191e" stroke="#545861"/>
            {[0, 1, 2].map(i => <circle key={i} className="led" cx={9 + 9*i} r="2.4" fill={i === 0 ? "#95ffbb" : "#ff7535"}/>)}
            {Array.from({length: 9}, (_, i) => <rect key={i} x={45 + i*5} y="-4" width="2" height="8" rx="1" fill="#565b64"/>)}
          </g>
          <g transform="translate(24 77) skewY(-26.6)" fill="#080910">
            {Array.from({length: 14}, (_, i) => <rect key={i} x={i*5.5} y="-7" width="3.2" height="14" rx="1"/>)}
            <rect x="84" y="-4" width="7" height="8" rx="1" fill="#ff6929"/>
          </g>
        </>
      ) : <path d="M-108 29l21 11M-78 44l6 3M78 44l30 -15" stroke="#737a88" strokeWidth="5" strokeLinecap="round"/>}
    </g>
  );
}

function Cluster() {
  return (
    <g transform="translate(337 227)">
      <path d={lid} transform="translate(0 140)" fill="#172133" opacity=".26" filter="url(#ambient)"/>
      {[84, 42, 0].map(y => (
        <g key={y} transform={`translate(0 ${y})`}>
          {y !== 84 && <path d={edge} transform="translate(0 17) scale(.95)" fill="url(#hot)"/>}
          <Platform server top={y === 0} />
        </g>
      ))}
      <ellipse cy="3" rx="59" ry="18" fill="#204c92" filter="url(#soft)" opacity=".24"/>
      <g className="floating kube">
        <g transform="skewY(-9) scale(.92 1)">
          <image href={kubernetes} x="-76" y="-148" width="144" height="144" style={{filter:"brightness(.68)"}}/>
          <image href={kubernetes} x="-69" y="-146" width="144" height="144"/>
        </g>
      </g>
    </g>
  );
}

function Docker() {
  return (
    <g transform="translate(-5 -9) skewY(8) scale(.92 1)">
      <use href="#whale" fill="#1152b8" x="5" y="3"/>
      <use href="#whale" fill="url(#water)"/>
      {[1, 2, 2, 3, 1].map((count, x) => (
        <g key={x} transform={`translate(${x*17 - 56} -50)`}>
          {Array.from({length: count}, (_, y) => (
            <g key={y} transform={`translate(0 ${-16*y})`}>
              <g className={y === count - 1 ? "box" : undefined} style={{animationDelay: -x * .24 + "s"}}>
                <path fill="#125ccb" d="M15 0l4 -3v14l-4 3Z"/>
                <path fill="#64c2ff" d="M0 0l4 -3h15l-4 3Z"/>
                <rect width="15" height="14" fill="#118dff" rx=".8"/>
              </g>
            </g>
          ))}
        </g>
      ))}
    </g>
  );
}

function Cloud() {
  return (
    <g transform="translate(3 -8) skewY(-9)">
      <use href="#cloud" x="-10" y="-4" fill="url(#steel)" stroke="#b0b5bf"/>
      <use href="#cloud" fill="url(#shell)" stroke="#c5cad1"/>
      <image href={aws} x="-38" y="-75" width="81" height="81"/>
    </g>
  );
}

function Container() {
  return (
    <g transform="translate(0 -55)">
      <path d="M-76 10l96 -48 56 28 -96 48Z" fill="#ff9149"/>
      <path d="M-76 10l56 28v52l-56 -28Z" fill="#d84309"/>
      <path d="M-20 38l96 -48v52l-96 48Z" fill="#ff6419"/>
      {Array.from({length: 12}, (_, i) => (
        <g key={i} transform={`translate(${i*7.5} ${i*-3.75})`}>
          <path d="M-13 40v42" stroke="#da4606" strokeWidth="4"/>
          <path d="M-11 39v42" stroke="#ff9349" strokeWidth="2"/>
          <path d="M-19 32l-45 -22" stroke="#f67527" strokeWidth="3"/>
        </g>
      ))}
      <g transform="translate(-72 17) skewY(26.6)">
        {[0,25].map(x => <g key={x} transform={`translate(${x} 0)`}>
          <rect width="23" height="43" fill="#ef5716" stroke="#8e300d" />
          <path d="M6 1V42M17 1V42" stroke="#73290c" strokeWidth="3"/>
          <path d="M7 1V42M18 1V42" stroke="#ffc79d" strokeWidth="1.6"/>
        </g>)}
      </g>
    </g>
  );
}

const nodes = [
  {x: 104, y: 172, icon: <Docker />},
  {x: 562, y: 154, icon: <Cloud />},
  {x: 108, y: 409, icon: <image href={jenkins} x="-65" y="-128" width="130" height="130" transform="skewY(8)"/>},
  {x: 565, y: 420, icon: <Container />},
];
const routes = [
  "M108 408L108 332Q108 325 100 321L45 293Q36 289 36 281V242L104 208",
  "M104 196L188 238Q196 242 204 238L247 216L337 261",
  "M337 324L424 368Q431 372 438 368L466 354Q473 350 480 354L565 397",
  "M565 420L643 381V308Q643 300 634 296L572 265Q562 260 562 251V154",
  "M337 258L445 204Q453 200 461 204L473 210Q481 214 489 210L562 174",
  "M108 437L185 398Q193 394 201 398L219 407Q227 411 235 407L337 356",
];

function Network() {
  return (
    <>
      <g fill="none" strokeWidth="1.3">
        <path d="M-15 376l252-126 45 23 379-190M0 110l565 283 125-64M102 62l504 252M60 300l462 231M69 508l609-305M229 527l452-226M9 233L372 52l151 75M98 461l232 116 282-141" stroke="#cfd1d4" strokeDasharray="3 6" />
        {routes.map((d,i) => <g key={d}>
          <path d={d} stroke="#b5bbc6" strokeWidth="2"/>
          <path d={d} stroke="#ff6216" strokeWidth="2.5" className="flow" strokeLinecap="round" style={{animationDelay: -i * .6 + "s"}}/>
        </g>)}
      </g>
      {[[55,68],[246,39],[422,62],[619,238],[175,313],[493,517],[329,488],[15,466]].map(([x,y]) => (
        <path key={x} d="M-5 0H5M0 -5V5" transform={`translate(${x} ${y})`} stroke="#9298a2" strokeWidth="1.6"/>
      ))}
      {[[210,97,1],[496,267,.82],[249,468,.83],[602,279,.45],[51,275,.53],[455,454,.48]].map(([x,y,s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M-12 0L0 -6L12 0L0 6Z" fill="#ffac6c"/>
          <path d="M-12 0L0 6V20L-12 14Z" fill="#ff6b20"/>
          <path d="M12 0L0 6V20L12 14Z" fill="#e24606"/>
        </g>
      ))}
    </>
  );
}

export default function Infrastructure() {
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPaused(preference.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  const label = paused ? "Play pipeline animation" : "Pause pipeline animation";
  return (
    <div className={"infrastructure" + (paused ? " paused" : "")}>
      <svg viewBox="0 0 680 560" role="img" aria-label="Illustration of a deployment pipeline connecting Jenkins, Docker containers, Kubernetes servers and AWS">
        <Definitions />
        <Network />
        <Cluster />
        {nodes.map(({x, y, icon}, i) => (
          <g key={x} transform={`translate(${x} ${y})`} className="node">
            <g transform="scale(.66)">
              <path d={lid} transform="translate(0 52)" fill="#0f2441" opacity=".22" filter="url(#ambient)"/>
              <Platform />
            </g>
            <ellipse cy="2" rx="48" ry="12" opacity=".18" fill="#122340" filter="url(#soft)"/>
            <g className="floating" style={{animationDelay: (-i * 1.3) + "s"}}>{icon}</g>
          </g>
        ))}
      </svg>
      <button className="motion" onClick={() => setPaused(!paused)} aria-label={label} title={label}>
        {paused ? <Play size={14}/> : <Pause size={14}/>}
      </button>
    </div>
  );
}
