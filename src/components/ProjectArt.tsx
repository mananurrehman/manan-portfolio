import { Link2 } from "lucide-react";
import kube from "../assets/kubernetes-original.svg";

function Cluster() {
  return (
    <g transform="translate(190 0)">
      <path d="M-95 116L0 70L95 116V130L0 178L-95 130Z" fill="#343b48"/>
      <path d="M-95 116L0 70L95 116L0 164Z" fill="#fff" stroke="#bec3cc"/>
      <path d="M-52 121H52L0 146Z" fill="none" stroke="#ef5919" strokeWidth="2" strokeDasharray="4 4"/>
      {[[-52,120],[52,120],[0,146]].map(([x,y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M0 0l-17 -9v-20l17 -9 17 9v20Z" fill="#ff661f"/>
          <path d="M0 0v-20l17 -9v20Z" fill="#cf4107"/>
          <path d="M0 -20l-17 -9 17 -9 17 9Z" fill="#ffb880"/>
        </g>
      ))}
      <image href={kube} width="86" height="86" x="-43" y="16"/>
    </g>
  );
}

function Monitor() {
  return (
    <g transform="translate(100 52) skewY(-8)">
      <path d="M79 99h26v31l24 9H56l23-9Z" fill="#737c8c"/>
      <rect width="184" height="112" rx="9" fill="#14171e"/>
      <rect x="5" y="-4" width="184" height="111" rx="9" fill="#303744"/>
      <path d="M22 22h150M22 46h150M22 70h150M22 92h150" stroke="#535b68" strokeDasharray="3 5"/>
      <path d="M21 66l22 -12 18 7 17 -35 18 38 22 -19 16 10 16 -31 21 6" fill="none" stroke="#ff7728" strokeWidth="4"/>
      <path d="M21 86l23 -7 22 2 22 -10 23 9 23 -13 21 7 16 -12" fill="none" stroke="#69d6b5" strokeWidth="3"/>
    </g>
  );
}

function Hotel() {
  return (
    <g transform="translate(190 42) scale(.92)">
      <path d="M-62 33L0 0L62 33L0 66Z" fill="white" stroke="#c4c9d1"/>
      <path d="M-49 33L0 7L49 33L0 59Z" fill="#d1d6e1"/>
      <path d="M0 11L45 35L49 33L0 7L-49 33L-45 35Z" fill="#929eb5"/>
      <path d="M-62 33L0 66V151L-62 118Z" fill="#f8faff"/>
      <path d="M62 33L0 66V151L62 118Z" fill="#c2cad7"/>
      {[-1,1].map(side => <g key={side} transform={`scale(${side} 1) translate(0 66) skewY(-28)`}>
        <rect y="3" width="62" height="5" fill="#ff6520"/>
        {Array.from({length:12}, (_, i) => (
          <rect key={i} x={7 + i%4*13} y={15+Math.floor(i/4)*18}
            width="9" height="12" fill={i === 5 || i === 11 ? "#ff8c44" : "#343943"}/>
        ))}
        <rect x="21" y="65" width="20" height="20" fill="#212732" />
        <path d="M17 65h28l8 6H25Z" fill="#fa571b"/>
      </g>)}
      <g transform="translate(3 -13) skewY(-28)">
        <rect x="-15" width="30" height="34" rx="4" fill="#ff601b"/>
        <path d="M-6 7v20M6 7v20M-6 17h12" stroke="white" strokeWidth="4"/>
      </g>
    </g>
  );
}

function Chart() {
  return (
    <g transform="translate(135 134) scale(.89)">
      {[37,68,99].map((height, i) => (
        <g key={i} transform={`translate(${i*52} ${26 - 22*i})`}>
          <path d={`M-20 0v-${height}l20 -10 20 10v${height}l-20 10Z`} fill={i === 2 ? "#ff661c" : "#343a44"}/>
          <path d={`M0 10v-${height}l20 -10v${height}Z`} fill="#151824" opacity=".32"/>
          <path d={`M0 ${10-height}l20 -10 -20 -10 -20 10Z`} fill={i === 2 ? "#ff9b54" : "#5c6472"}/>
        </g>
      ))}
      <g transform="translate(103 18) skewY(-14)">
        <ellipse cx="-7" rx="32" ry="37" fill="#e94a0a"/>
        <ellipse rx="32" ry="37" fill="#ff8532" stroke="#ffbb71" strokeWidth="3"/>
        <text textAnchor="middle" y="15" fontSize="43" fontWeight="650" fill="white">$</text>
      </g>
    </g>
  );
}

export default function ProjectArt({ type }: { type: string }) {
  return (
    <div className="project-art" aria-hidden="true">
      <svg viewBox="0 0 380 210">
        <path d="M0 60l265 132 115 -57M0 125l155 77 225-112M25 200l340-170M-5 140l227-114 176 88"
          fill="none" stroke="#bec3cc" strokeDasharray="3 5"/>
        <path d="M47 58h10m-5 -5v10M296 164h10m-5 -5v10M325 30h10m-5 -5v10" stroke="#818896"/>
        <path d="M67 120l10 -5 10 5 -10 5zM300 66l7 -4 7 4 -7 4z" fill="#ff641d"/>
        <ellipse cx="190" cy="155" rx="91" ry="23" fill="#26324b" opacity=".17" filter="url(#ambient)"/>
        {type === "cluster" ? <Cluster/> : type === "metrics" ? <Monitor/> :
          type === "hotel" ? <Hotel/> : type === "finance" ? <Chart/> : (
          <g transform="translate(190 104) rotate(-34) translate(-88 -88)">
            {[10,0].map(y => (
              <Link2 key={y} size={176} y={y} strokeWidth={3.1} color={y ? "#151823" : "#383d46"}/>
            ))}
            <path d="M62 88H114" stroke="#ff671c" strokeWidth="22" strokeLinecap="round"/>
          </g>
        )}
      </svg>
    </div>
  );
}
