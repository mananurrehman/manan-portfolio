export const stages = [
  ["Source control", "Git · GitHub", "A push to a protected branch starts a workflow for this commit. The build uses that exact revision."],
  ["Continuous integration", "Jenkins · GitHub Actions · Azure DevOps", "The CI runner checks out the code, installs dependencies and builds the application. These are the CI tools I use across different projects."],
  ["Testing", "pytest · Playwright", "Automated tests exercise the API and browser workflows. A failed test blocks the release."],
  ["Security & quality", "SonarQube · Trivy · OWASP Dependency-Check", "Quality gates flag code issues and vulnerable dependencies before the release can proceed."],
  ["Containerization", "Docker · Docker Compose", "A multi-stage build packages the app and its runtime. Compose defines how the services connect."],
  ["Deployment", "Azure VMs · AWS EC2 · Linux", "A deployment job pulls the tagged image onto a Linux host, starts services and verifies readiness."],
  ["Monitoring", "Grafana · Prometheus · InfluxDB", "Dashboards surface host and container metrics after release. A successful test alone does not confirm that data is arriving."],
];

export const layers = [
  ["Base OS", "A minimal filesystem provides the system libraries the process needs."],
  ["Runtime", "Node.js or Python runs the application inside the container."],
  ["Dependencies", "Copying lockfiles first lets Docker reuse unchanged dependencies."],
  ["Application code", "A multi-stage Dockerfile copies only the files needed at runtime."],
  ["Configuration", "Compose supplies settings at runtime. Networks link services and volumes keep database data."],
  ["Entrypoint", "A startup script launches the process. Health checks verify that it responds."],
];

export const environments = [
  {name:"Microsoft Azure", level:"Professional experience", nodes:["Azure DevOps", "SSH connection", "Linux VM", "Docker services"], copy:"I maintain multi-stage YAML pipelines, configure SSH service connections and automate deployment, verification and teardown on Azure Linux VMs."},
  {name:"Amazon Web Services", level:"Hands-on project", nodes:["Internet gateway", "VPC route table", "Security group", "EC2 instance"], copy:"For my AWS projects I configured IAM, VPCs, public and private subnets, route tables and security groups. QuickStay runs containerized services on EC2."},
  {name:"Oracle Cloud", level:"Hands-on project", nodes:["Linux VM", "Docker Compose", "Prometheus", "Grafana"], copy:"I provisioned a Linux VM and used Docker Compose to run the monitoring stack. Prometheus collects host and container metrics for Grafana."},
];

export const incident = [
  ["Monitoring active", "The controller runs the test plan on one server. Docker-based Playwright agents on a second server send performance measurements to InfluxDB for Grafana.", "Test running · samples arriving", "Simulate failure"],
  ["Metrics missing", "The test completes, but the Grafana graph stops updating. I followed the metrics path from the remote agents back to the database.", "Test passed · no new samples", "Investigate"],
  ["Wrong endpoint", "The agents sent metrics to localhost. Inside each agent container, that address points back to the container itself. InfluxDB was running on another server.", "Writer disconnected · local endpoint unreachable", "Apply SSH tunnel & relay"],
  ["Connection restored", "A private SSH tunnel and relay now forward agent traffic to the remote InfluxDB service. The next check is whether new samples reach the dashboard.", "Relay connected · checking ingestion", "Verify metrics"],
  ["Incident resolved", "New samples arrived during the next test and Grafana resumed plotting them. The gap remains visible because the missing samples were never recorded.", "Metrics flowing · dashboard updating", "Reset incident"],
];
