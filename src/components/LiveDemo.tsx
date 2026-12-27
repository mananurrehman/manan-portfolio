import { useState } from "react";
import { Activity, Boxes, CloudUpload, Pause, Play } from "lucide-react";
import Infrastructure from "./Infrastructure";

const steps = [
  {name: "Build", icon: Boxes},
  {name: "Deploy", icon: CloudUpload},
  {name: "Monitor", icon: Activity},
];

export default function LiveDemo({compact}: {compact:boolean}) {
  const [phase, setPhase] = useState(0);
  const [paused, setPaused] = useState(false);
  const [showResult, setShowResult] = useState(false);
  function selectStage(index: number) {
    setPhase(index);
    setShowResult(paused);
  }
  function togglePause() {
    if (!paused) setShowResult(true);
    setPaused(!paused);
  }
  const label = paused ? "Play deployment demo" : "Pause deployment demo";
  return (
    <div className={"live-demo" + (paused ? " paused" : "")} data-phase={phase} data-result={showResult}>
      <Infrastructure phase={phase}/>
      <div className="live-controls" role="group" aria-label="Illustrative deployment stages">
        {steps.map(({name, icon:Icon},i) => (
          <button key={name} aria-pressed={phase===i} onClick={() => selectStage(i)}>
            <Icon size={16}/>{name}
            {phase===i && !compact && <i className="phase-progress" onAnimationEnd={() => selectStage((i+1)%steps.length)}/>}
          </button>
        ))}
        {!compact && <button className="pause-demo" aria-label={label} title={label} onClick={togglePause}>
          {paused ? <Play size={14}/> : <Pause size={14}/>}
        </button>}
      </div>
    </div>
  );
}
