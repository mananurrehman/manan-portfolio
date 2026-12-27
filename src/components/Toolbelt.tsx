import docker from "../assets/docker-original.svg";
import kubernetes from "../assets/kubernetes-original.svg";
import azure from "../assets/azuredevops-original.svg";
import jenkins from "../assets/jenkins-original.svg";
import aws from "../assets/amazonwebservices-original.svg";
import git from "../assets/git-original.svg";
import python from "../assets/python-original.svg";

const tools = [
  ["Docker",docker], ["Kubernetes",kubernetes], ["Azure DevOps",azure],
  ["Jenkins",jenkins], ["AWS",aws], ["Git",git], ["Python",python],
];

export default function Toolbelt({compact}: {compact:boolean}) {
  return (
    <div className="toolbelt" tabIndex={compact ? 0 : undefined} aria-label="Tools I use" role="group">
      {[0,1].map(copy=><ul key={copy} aria-hidden={copy===1}>
        {tools.map(([name,src])=><li key={name}><img alt="" src={src} width="28" height="28"/>{name}</li>)}
      </ul>)}
    </div>
  );
}
