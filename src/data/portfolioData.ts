export const personalInfo = {
  name: "Manan ur Rehman",
  title: "DevOps Engineer",
  cvUrl: "/Manan-ur-Rehman-CV.pdf",
  email: "mananurrehman@gmail.com",
  phone: "+92 303 0083727",
  location: "Islamabad, Pakistan",
  linkedin: "https://www.linkedin.com/in/mananurrehman/",
  github: "https://github.com/mananurrehman",
  availability: "I’m open to full-time DevOps roles, independent projects and collaborations. I welcome remote work and opportunities to relocate.",
  summary: "I build CI/CD pipelines, run containerized applications on Linux and automate cloud deployments with Azure DevOps, Bash and Python.",
};

export const experience = [
  {
    company: "TestRunner Inc.",
    role: "DevOps Engineer",
    dates: "May 2026 – Present",
    location: "Remote · US-based company",
    highlights: [
      "Maintain multi-stage Azure DevOps pipelines for deployment and teardown on Azure Linux VMs.",
      "Package application components and browser testing environments in Docker for the QA team.",
      "Automate deployments and service checks in Bash and Python, including Salesforce workflows.",
      "Troubleshoot Linux, Docker and SSH issues and document deployment procedures.",
      "Support distributed performance testing and monitor results in Grafana and InfluxDB.",
    ],
  },
  {
    company: "Capital Development Authority (CDA)",
    role: "DevOps training placement",
    dates: "October 2025 – March 2026",
    location: "Islamabad, Pakistan",
    highlights: [
      "Deployed and managed Docker applications on Ubuntu servers.",
      "Built Jenkins pipelines with automated tests and security checks.",
      "Managed Linux accounts, file permissions and Git workflows.",
    ],
  },
];

export const skills = [
  {
    label: "Professional experience",
    groups: [
      ["CI/CD & version control", "Azure DevOps, multi-stage YAML pipelines, SSH service connections, deployment checks and teardown automation. Git, GitHub, webhooks and branch protection."],
      ["Containers & Linux", "Docker, Compose, multi-stage builds, registries, health checks, networks and volumes. Ubuntu on Azure VMs, SSH, permissions, cron, services and logs."],
      ["Scripting & automation", "Bash and Python scripts for deployments, error handling, service checks, REST API calls and database operations. YAML and JSON configuration."],
      ["Testing & observability", "Playwright with Chromium and Chrome, noVNC, Xvfb and Openbox. Distributed test agents, InfluxDB metrics and Grafana dashboards."],
      ["Application delivery", "Java deployments on Apache Tomcat. Salesforce CLI, Metadata API, OAuth, REST and Composite APIs for deployment automation."],
      ["Team workflows", "Git branching and merging, required checks, SSH authentication, Jira integrations, onboarding and technical documentation."],
    ],
  },
  {
    label: "Hands-on projects",
    groups: [
      ["Kubernetes & Minikube", "Deployments, StatefulSets, Services, Ingress, namespaces, ConfigMaps, Secrets, persistent volumes, init containers, probes, resource limits and manual scaling."],
      ["Cloud & networking", "AWS EC2, IAM, VPCs, subnets, route tables, gateways and security groups. Oracle Cloud VMs, TCP/IP, DNS, TLS, firewalls and SSH tunnels."],
      ["Delivery & web serving", "Jenkins pipelines, GitHub Actions workflow chaining, test gates, registry publishing and SSH deployments. Nginx reverse proxies, frontend hosting and API routing."],
      ["Monitoring", "Prometheus scrape targets, Grafana dashboards, host metrics with Node Exporter and container metrics with cAdvisor."],
      ["DevSecOps", "SonarQube, Trivy, OWASP Dependency-Check, Bandit, Gitleaks, Hadolint, pip-audit, Flake8 and pytest. Security gates and vulnerability remediation."],
      ["Databases", "PostgreSQL and MySQL, schema design, SQL, persistent storage, database connections and troubleshooting writes and logs."],
    ],
  },
  {
    label: "Learning & development",
    groups: [
      ["Infrastructure as code", "Terraform fundamentals, including HCL, providers, resources, state and modules. Configuration management with Ansible."],
      ["Kubernetes & GitOps", "Advanced Kubernetes operations, managed clusters on AKS and EKS, Helm charts and GitOps delivery with Argo CD."],
      ["Reliability & security", "Cloud-native security, production reliability and recovery planning for containerized applications."],
    ],
  },
];

export const additionalSkills = [
  ["Languages", "Python, Bash, SQL, Java, C++, JavaScript and introductory TypeScript."],
  ["Web applications", "Flask, FastAPI, Node.js, Express, SQLAlchemy, Alembic, REST APIs, React, HTML, CSS, Tailwind CSS, Jinja2 and Chart.js."],
  ["Other tools", "Claude Code and AI-assisted development workflows. Earlier work with WordPress, Elementor, GoHighLevel and introductory Flutter."],
];

export interface CaseStudy {
  title: string;
  category: string;
  summary: string;
  challenge: string;
  architecture: string[];
  implementation: string[];
  result: string;
  tech: string[];
  github?: string;
}

export const workStudies: CaseStudy[] = [
  {
    category: "QA infrastructure",
    title: "Containerized browser automation",
    summary: "I gave QA a consistent browser environment for automation and performance testing.",
    challenge: "The QA team needed to run automated tests on Linux and inspect the browser remotely during a run.",
    architecture: ["Playwright", "Chromium", "Xvfb + Openbox", "noVNC"],
    implementation: [
      "Packaged Playwright and the browser in Docker alongside a virtual display and a lightweight window manager.",
      "Used noVNC to give testers remote access to the browser desktop.",
    ],
    result: "The QA team used the containerized environment for automated browser tests and performance runs.",
    tech: ["Docker", "Playwright", "Chromium", "Chrome", "noVNC", "Xvfb", "Openbox", "Linux"],
  },
  {
    category: "Observability",
    title: "Distributed performance monitoring",
    summary: "I restored live performance metrics from remote test agents.",
    challenge: "The tests passed, but remote Playwright agents sent metrics to localhost, leaving a gap in Grafana.",
    architecture: ["Playwright agents", "SSH tunnel + relay", "InfluxDB", "Grafana"],
    implementation: [
      "Separated test orchestration from the remote containers running the workload.",
      "Used Bash and SSH to trace connectivity between the agents and the metrics database, then routed the metrics through a private SSH tunnel and relay.",
    ],
    result: "I verified that the remote agents were sending metrics to InfluxDB and that Grafana displayed them during a live test.",
    tech: ["Docker", "Linux", "Bash", "SSH", "Grafana", "InfluxDB"],
  },
  {
    category: "Cloud delivery",
    title: "Automated cloud deployments",
    summary: "I automated service deployment and verification on Azure Linux VMs.",
    challenge: "Deployments depended on multiple scripts, container services and SSH connections. A failed step could leave the state of the remote service unclear.",
    architecture: ["Azure DevOps", "SSH", "Azure VM", "Docker services"],
    implementation: [
      "Maintained multi-stage YAML pipelines and containerized deployment components.",
      "Used Bash and Python to check services, diagnose connectivity failures and automate deployment and teardown tasks.",
    ],
    result: "The pipeline can deploy services and verify their state on the target VM. I resolved failures in the deployment scripts and SSH connections.",
    tech: ["Azure DevOps", "Azure VMs", "Linux", "Docker", "Bash", "Python", "SSH", "YAML"],
  },
];

export const projects: CaseStudy[] = [
  {
    title: "Three-tier Kubernetes application",
    category: "Deployment & recovery",
    summary: "I scaled the API and verified that PostgreSQL records survived the deletion of the database pod.",
    github: personalInfo.github + "/3-tier-k8s-app",
    challenge: "The frontend, API and database needed independent deployments. Scaling the API or replacing the database pod had to preserve application data.",
    architecture: ["NGINX Ingress", "/ → React · Nginx", "/api → Express", "PostgreSQL · 1Gi PVC"],
    implementation: [
      "Deployed separate frontend, API and database workloads on Minikube. Configured Services and Ingress routing for web and API traffic.",
      "Added startup dependencies, health probes, resource requests and limits. Used a StatefulSet and a persistent volume claim for PostgreSQL.",
      "Deleted the database pod, checked the existing records after recovery and scaled the API replicas.",
    ],
    result: "The replacement database pod retained the existing records. The additional backend pods passed their health checks.",
    tech: ["Kubernetes", "Minikube", "Docker", "Docker Compose", "React", "Nginx", "Node.js", "Express", "PostgreSQL", "YAML"],
  },
  {
    title: "Container monitoring & observability",
    category: "Observability on Oracle Cloud",
    summary: "I built dashboards for Linux host and container metrics, then traced missing data to storage and access issues.",
    challenge: "I needed to distinguish host resource usage from individual container activity on an Ubuntu VM.",
    architecture: ["Ubuntu + Docker", "Exporters", "Prometheus", "Grafana"],
    implementation: [
      "Deployed the monitoring stack with Docker Compose on Oracle Cloud.",
      "Configured Prometheus to scrape Node Exporter and cAdvisor, then built Grafana dashboards for host and container metrics.",
      "Troubleshot cAdvisor storage and AppArmor issues and corrected dashboard queries.",
    ],
    result: "The dashboards show both host and container resource usage, making it possible to investigate activity at either level.",
    tech: ["Prometheus", "Grafana", "cAdvisor", "Node Exporter", "Docker Compose", "Ubuntu", "Oracle Cloud"],
  },
  {
    title: "QuickStay",
    category: "Hotel booking platform",
    summary: "I added automated tests and security checks before deploying a Flask booking platform to AWS EC2.",
    github: personalInfo.github + "/quickstay",
    challenge: "The booking application needed a repeatable release process that caught code and dependency issues before deployment.",
    architecture: ["GitHub", "Jenkins", "Docker Compose", "AWS EC2"],
    implementation: [
      "Built a Flask and PostgreSQL application with separate user and administrator roles for listings and reservations.",
      "Set up Jenkins and GitHub Actions workflows with tests, SonarQube, Trivy and OWASP Dependency-Check.",
      "Configured AWS networking, SSH deployment and branch protection with required checks.",
    ],
    result: "I remediated high-severity dependency vulnerabilities and deployed the containerized application to EC2 with automated checks in place.",
    tech: ["Jenkins", "AWS EC2", "Docker Compose", "GitHub Actions", "Docker", "Flask", "PostgreSQL", "Tailwind CSS", "SonarQube", "Trivy", "OWASP Dependency-Check"],
  },
  {
    title: "Finvestigate",
    category: "Personal finance tracker",
    summary: "I automated image scanning and SSH deployments for a multi-user finance tracker, with separate Azure pipelines for deployment and teardown.",
    github: personalInfo.github + "/finvestigate",
    challenge: "The finance tracker needed authenticated access to transaction data and a consistent way to release changes.",
    architecture: ["GitHub Actions", "Docker Hub", "SSH", "Oracle Cloud"],
    implementation: [
      "Built Flask authentication, role-based access, transaction tracking and dashboards backed by PostgreSQL and SQLAlchemy.",
      "Chained GitHub Actions workflows for image scanning, registry publishing and SSH deployment.",
      "Maintained separate Azure DevOps pipelines for deployment and teardown.",
    ],
    result: "The core application supports multiple users and transaction dashboards. The delivery workflows automate publishing and deployment.",
    tech: ["GitHub Actions", "Azure DevOps", "Docker", "Oracle Cloud", "Docker Compose", "Python", "Flask", "SQLAlchemy", "PostgreSQL", "Jinja2", "Tailwind CSS", "Chart.js"],
  },
  {
    title: "URL shortener",
    category: "Bitly Clone",
    summary: "I packaged a URL shortener and its database with Docker Compose and automated releases with Jenkins.",
    github: personalInfo.github + "/bitly_clone",
    challenge: "Users needed short links and private click analytics. The application and database needed to start reliably together.",
    architecture: ["Jenkins", "Docker Compose", "Flask", "PostgreSQL"],
    implementation: [
      "Built sign-in, role-based access, short code generation, click tracking and user dashboards.",
      "Connected Flask and PostgreSQL through Docker Compose, added health checks and configured Jenkins and GitHub Actions.",
    ],
    result: "Users can generate short URLs and track clicks in their own dashboards. Jenkins automates the build and deployment process.",
    tech: ["Docker Compose", "Jenkins", "GitHub Actions", "Python", "Flask", "PostgreSQL", "SQLAlchemy", "Jinja2", "Tailwind CSS", "Docker"],
  },
];

export const education = {
  degree: "BS Information Technology",
  years: "2021 – 2025",
  cgpa: "3.45 / 4.00",
  university: "Bahauddin Zakariya University, Multan",
};

export const certifications = [
  { name: "Advanced Jenkins", provider: "KodeKloud" },
  { name: "Jenkins Pipelines", provider: "KodeKloud" },
  { name: "Docker for Absolute Beginners", provider: "KodeKloud" },
  { name: "Kubernetes Hands-On Tutorial", provider: "KodeKloud" },
  { name: "AWS Basics Crash Course", provider: "KodeKloud" },
  { name: "Git for Beginners", provider: "KodeKloud" },
  { name: "Claude Code in Action", provider: "Anthropic" },
  { name: "CCNA training", provider: "NAVTTC" },
];
