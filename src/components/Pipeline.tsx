import { useEffect, useState } from "react";
import { Check, Play, Square, RotateCcw } from "lucide-react";

const stages = [
  ["Checkout", "Jenkins checks out the commit that triggered the GitHub webhook."],
  ["SonarQube", "SonarQube checks the application code against the quality gate."],
  ["Trivy", "Trivy scans project files for known vulnerabilities."],
  ["OWASP", "Dependency-Check looks for known issues in third-party libraries."],
  ["Deploy", "Docker Compose starts the application and database on EC2."],
  ["Verify", "Jenkins checks that the deployed application responds."],
];

export default function Pipeline() {
  const [step, setStep] = useState(-1);
  const done = step === stages.length;
  const running = step >= 0 && !done;
  const Action = running ? Square : done ? RotateCcw : Play;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setStep(step + 1), 2400);
    return () => window.clearTimeout(timer);
  }, [step, running]);

  return (
    <div className="pipeline">
      <div className="pipeline-title">
        <div>
          <div className="eyebrow">Simulation</div>
          <h3>QuickStay · Jenkins pipeline</h3>
        </div>
        <button className="btn" onClick={() => setStep(running ? -1 : 0)}>
          <Action size={15} />{running ? "Stop" : done ? "Replay" : "Run demo"}
        </button>
      </div>
      <ol>
        {stages.map(([label, info], i) => (
          <li key={label} className={step > i ? "passed" : step === i ? "current" : ""} title={info}>
            <span>{step > i ? <Check size={18}/> : i + 1}</span>{label}
          </li>
        ))}
      </ol>
      <p role="status">
        {done ? "Simulation complete. All six stages passed." : running ? stages[step][1] :
          "Follow a GitHub push through security checks and deployment to AWS EC2."}
      </p>
    </div>
  );
}
