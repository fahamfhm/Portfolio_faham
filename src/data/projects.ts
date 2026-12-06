export type Category = "cybersecurity" | "software" | "network";
export type StatusTone = "cyan" | "amber" | "indigo" | "muted";

export interface WorkflowStep {
  step: string;
  detail: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  org?: string;
  category: Category;
  status: string;
  statusTone: StatusTone;
  statusNote: string;
  summary: string;
  stack: string[];
  features: string[];
  overview: string;
  implemented?: string[];
  planned?: string[];
  areas?: string[];
  workflow?: WorkflowStep[];
  lessons?: string[];
  diagram?: "soc";
  screenshots: number;
  repo: string | null;
  featured?: boolean;
}

export const filters: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "cybersecurity", label: "Cybersecurity" },
  { id: "software", label: "Software Engineering" },
  { id: "network", label: "Network Technology" },
];

export const projects: Project[] = [
  {
    id: "mini-soc-lab",
    index: "01",
    title: "Mini Security Operations Centre (SOC) Lab",
    category: "cybersecurity",
    status: "Active practical project",
    statusTone: "cyan",
    statusNote: "Active",
    summary:
      "A virtualised security monitoring environment built to understand how a SOC collects, monitors and investigates endpoint security events.",
    stack: ["VMware Workstation", "Ubuntu Server", "Windows 11", "Wazuh SIEM", "Sysmon", "Windows Event Logs"],
    features: [
      "Wazuh deployed on Ubuntu Server",
      "Windows endpoint monitoring integration",
      "Sysmon configured for detailed Windows telemetry",
      "Windows event collection forwarded to Wazuh",
      "Centralised security alert review",
      "Basic security event investigation practice",
    ],
    overview:
      "This lab reproduces, at a small scale, the shape of a real security operations centre: endpoints generate telemetry, an agent forwards it, and a central platform normalises, indexes and surfaces it for an analyst to investigate. The goal is understanding the pipeline end to end — not claiming enterprise detection capability.",
    implemented: [
      "Deployed Wazuh on an Ubuntu Server virtual machine.",
      "Integrated a Windows 11 endpoint for monitoring.",
      "Configured Sysmon to produce detailed Windows telemetry.",
      "Connected Windows event collection to Wazuh.",
      "Investigated failed login events.",
      "Explored process creation and process termination monitoring.",
      "Examined centralised security alerts.",
      "Practiced basic security event investigation.",
    ],
    workflow: [
      { step: "01 · Generate", detail: "Activity happens on the Windows 11 endpoint — logons, process creation, process termination." },
      { step: "02 · Collect", detail: "Sysmon and Windows Event Logs record the activity as structured events." },
      { step: "03 · Forward", detail: "The Wazuh agent on the endpoint ships events to the Ubuntu Server manager." },
      { step: "04 · Normalise", detail: "Wazuh decodes and indexes the events so they can be searched centrally." },
      { step: "05 · Detect", detail: "Rules raise alerts for patterns such as repeated failed authentication attempts." },
      { step: "06 · Investigate", detail: "The event is opened in context — host, user, time, related process — and reasoned about." },
    ],
    lessons: [
      "Telemetry quality decides investigation quality: a missing channel means a blind spot, not a clean host.",
      "A SIEM is only as useful as the rules and the analyst reading them — the platform does not make decisions.",
      "Centrally indexing events from two different operating systems teaches normalisation better than reading about it.",
      "Investigating failed logins is a starting point; it is not incident response, and this lab does not claim to be one.",
    ],
    diagram: "soc",
    screenshots: 4,
    repo: null,
    featured: true,
  },
  {
    id: "red-team-lab",
    index: "02",
    title: "Red Team and Penetration Testing Lab",
    category: "cybersecurity",
    status: "Planned / In development",
    statusTone: "amber",
    statusNote: "In development",
    summary:
      "A developing practical red-team learning environment, built strictly inside authorised virtual lab infrastructure.",
    stack: ["VMware Workstation", "Kali Linux", "Windows targets", "Nmap", "Lab documentation"],
    features: [
      "Virtualised lab infrastructure",
      "Network reconnaissance",
      "Service enumeration",
      "Vulnerability assessment",
      "Web application security testing",
      "Linux and Windows security",
      "Controlled exploitation in authorised lab environments",
      "Security documentation and remediation notes",
    ],
    overview:
      "A red-team lab that is being built and studied, not a completed capability. Everything practised here runs against systems I own or have explicit permission to test. No results, findings or exploit successes are claimed for this project.",
    planned: [
      "Build an isolated virtualised lab network with clearly defined authorisation boundaries.",
      "Practice network reconnaissance and service enumeration.",
      "Work through vulnerability assessment methodology against lab targets.",
      "Test web application security concepts against deliberately vulnerable applications.",
      "Study Linux and Windows security hardening from the attacker's perspective.",
      "Carry out controlled exploitation only inside the authorised lab.",
      "Document findings and remediation guidance in a structured report.",
    ],
    areas: [
      "Virtualized lab infrastructure",
      "Network reconnaissance",
      "Service enumeration",
      "Vulnerability assessment",
      "Web application security testing",
      "Linux security",
      "Windows security",
      "Controlled exploitation in authorized lab environments",
      "Security documentation and remediation",
    ],
    screenshots: 0,
    repo: null,
  },
  {
    id: "network-security-analysis",
    index: "03",
    title: "Network Security and Analysis",
    category: "network",
    status: "Learning / Practical development",
    statusTone: "indigo",
    statusNote: "Learning",
    summary:
      "Practical network analysis work: discovering what is on a network, reading the traffic it produces, and reasoning about it from a security point of view.",
    stack: ["Nmap", "Wireshark", "Linux", "VMware Workstation"],
    features: [
      "Network discovery",
      "Traffic analysis",
      "Network protocols",
      "Service identification",
      "Network troubleshooting",
      "Security analysis",
    ],
    overview:
      "This is the networking foundation underneath the security work: you cannot defend a network you have not mapped and cannot read. The activities below are the ones I can demonstrate in a lab environment.",
    areas: [
      "Network discovery",
      "Traffic analysis",
      "Network protocols",
      "Service identification",
      "Network troubleshooting",
      "Security analysis",
    ],
    screenshots: 2,
    repo: null,
  },
  {
    id: "flow-pos",
    index: "04",
    title: "Flow POS",
    org: "FlowSuite",
    category: "software",
    status: "Engineering project",
    statusTone: "indigo",
    statusNote: "Built",
    summary:
      "An offline-first Windows point-of-sale system designed to keep business operations running without continuous internet connectivity.",
    stack: ["React", "TypeScript", "Electron", "Python", "FastAPI", "SQLite"],
    features: [
      "Desktop application architecture",
      "Local database management",
      "REST API integration",
      "Business operations workflows",
      "Authentication and role-based access control",
      "Audit logging",
      "Inventory and sales management",
    ],
    overview:
      "Flow POS treats connectivity as a luxury: the desktop client, the local database and the API all have to behave when the network does not. The engineering interest is in the architecture — how state, permissions and audit trails stay consistent on a machine that may be offline for hours.",
    implemented: [
      "Desktop application shell built with Electron and a React + TypeScript frontend.",
      "Local SQLite database as the system of record for offline operation.",
      "REST API layer built with Python and FastAPI.",
      "Authentication and role-based access control.",
      "Audit logging of operational actions.",
      "Inventory and sales management workflows.",
    ],
    planned: [
      "Broader deployment across real business environments — not claimed at this stage.",
      "Additional reporting and integration features.",
    ],
    screenshots: 3,
    repo: null,
  },
  {
    id: "edexa",
    index: "05",
    title: "EdeXa",
    org: "EdeXa by FlowSuite",
    category: "software",
    status: "Concept / Architecture",
    statusTone: "muted",
    statusNote: "Concept",
    summary:
      "An educational technology platform concept focused on digital institutional management and structured academic workflows.",
    stack: ["React", "TypeScript", "PostgreSQL", "REST APIs"],
    features: [
      "Application architecture",
      "Database design",
      "Multi-role access control",
      "Institutional management",
      "Software engineering",
      "Educational technology",
    ],
    overview:
      "EdeXa is at the design stage: the emphasis is on modelling institutions, roles and academic workflows correctly before writing feature code. PostgreSQL is the intended database technology.",
    implemented: [
      "Concept definition and scope of the institutional management problem.",
      "Initial application architecture and layering decisions.",
      "Initial database design direction with PostgreSQL as the intended database.",
    ],
    planned: [
      "Full schema implementation and migrations.",
      "Multi-role access control implementation.",
      "Academic workflow modules and institutional management features.",
      "Production deployment — not claimed.",
    ],
    screenshots: 1,
    repo: null,
  },
  {
    id: "web-application-development",
    index: "06",
    title: "Web Application Development",
    category: "software",
    status: "Ongoing category",
    statusTone: "muted",
    statusNote: "Ongoing",
    summary:
      "A working category for additional web development work produced alongside my studies and internship — no individual deployments are claimed here.",
    stack: ["React.js", "JavaScript", "TypeScript", "PHP", "Laravel", "HTML", "CSS", "REST APIs", "MySQL", "MongoDB"],
    features: [
      "Frontend interfaces in React, JavaScript and TypeScript",
      "Server-side development with PHP and Laravel",
      "REST API design and consumption",
      "Relational and document data modelling",
      "Responsive, accessible markup with HTML and CSS",
    ],
    overview:
      "Rather than invent project names or deployments, this entry documents the technologies I work with for web development. Individual project entries will replace it as work is completed and can be shown.",
    areas: [
      "React.js",
      "JavaScript",
      "TypeScript",
      "PHP",
      "Laravel",
      "HTML",
      "CSS",
      "REST APIs",
      "MySQL",
      "MongoDB",
    ],
    screenshots: 0,
    repo: null,
  },
];

export const categoryLabels: Record<Category, string> = {
  cybersecurity: "Cybersecurity",
  software: "Software Engineering",
  network: "Network Technology",
};
