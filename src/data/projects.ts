
export type Category =
  | "web"
  | "desktop"
  | "mobile"
  | "cybersecurity"
  | "network"
  | "iot"
  | "aiml";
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
  categories?: Category[];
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
  live?: string | null;
  featured?: boolean;
}

export const filters: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "web", label: "Web" },
  { id: "desktop", label: "Desktop" },
  { id: "mobile", label: "Mobile" },
  { id: "cybersecurity", label: "Cybersecurity" },
  { id: "network", label: "Network" },
  { id: "iot", label: "IoT" },
  { id: "aiml", label: "AI/ML" },
];

export const categoryLabels: Record<Category, string> = {
  web: "Web",
  desktop: "Desktop",
  mobile: "Mobile",
  cybersecurity: "Cybersecurity",
  network: "Network",
  iot: "IoT",
  aiml: "AI/ML",
};

// Use this helper for projects whose technical information
// still needs to be documented.
const placeholder = (
  id: string,
  index: string,
  title: string,
  category: Category = "web",
  org?: string
): Project => ({
  id,
  index,
  title,
  ...(org ? { org } : {}),
  category,
  status: "Details to be added",
  statusTone: "muted",
  statusNote: "Documentation pending",
  summary: `${title} is part of my project portfolio. Detailed project information will be added.`,
  stack: [],
  features: [],
  overview:
    "Project overview, objectives, architecture, implementation details and technical contributions are yet to be documented.",
  planned: [
    "Document project objectives and scope.",
    "Add architecture and implementation details.",
    "Document technologies and tools used.",
    "Add project screenshots and repository links where available.",
  ],
  screenshots: 0,
  repo: null,
});

export const projects: Project[] = [
  // 01 — EdeXa
  {
    id: "edexa",
    index: "01",
    title: "EdeXa",
    org: "EdeXa by FlowSuite",
    category: "web",
    categories: ["web"],
    status: "Concept / Architecture",
    statusTone: "muted",
    statusNote: "Concept",
    summary:
      "An educational technology platform focused on digital institutional management and structured academic workflows.",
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
      "EdeXa focuses on modelling institutions, roles and academic workflows. PostgreSQL is the intended database technology.",
    implemented: [
      "Concept definition and scope of the institutional management problem.",
      "Initial application architecture and layering decisions.",
      "Initial database design direction with PostgreSQL as the intended database.",
    ],
    planned: [
      "Full schema implementation and migrations.",
      "Multi-role access control implementation.",
      "Academic workflow modules and institutional management features.",
      "Production deployment.",
    ],
    screenshots: 1,
    repo: null,
    live: "https://edexa.flowsuite.cc",
    featured: true,
  },

  // 02 — FlowSuite
  {
    id: "flowsuite",
    index: "02",
    title: "FlowSuite",
    org: "Software Business / Technology Brand",
    category: "web",
    categories: ["web"],
    status: "Entrepreneurial venture",
    statusTone: "indigo",
    statusNote: "Founder",
    summary:
      "A software product company and technology brand building practical digital products for businesses and organizations.",
    stack: ["React", "TypeScript", "Python", "FastAPI", "PostgreSQL", "SQLite"],
    features: [
      "Independent software products",
      "Educational technology",
      "Point-of-sale software",
      "Business solutions",
      "Product development",
      "Technology brand",
    ],
    overview:
      "FlowSuite is the organizational identity behind EdeXa, Flow POS and other software initiatives. It provides the structure for developing and maintaining independent products for business and organizational requirements.",
    implemented: [
      "Established the FlowSuite software business identity.",
      "Created and manages product development initiatives.",
      "Associated EdeXa and Flow POS with the FlowSuite product ecosystem.",
    ],
    planned: [
      "Expand the portfolio of independent software products.",
      "Develop additional business and organizational solutions.",
    ],
    screenshots: 0,
    repo: null,
    live: "https://flowsuite.cc",
  },

  // 03 — Flow POS
  {
    id: "flow-pos",
    index: "03",
    title: "Flow POS",
    org: "FlowSuite",
    category: "desktop",
    categories: ["desktop", "web"],
    status: "Engineering project",
    statusTone: "indigo",
    statusNote: "Built",
    summary:
      "An offline-first Windows point-of-sale system designed to keep business operations running without continuous internet connectivity.",
    stack: [
      "React",
      "TypeScript",
      "Electron",
      "Python",
      "FastAPI",
      "SQLite",
    ],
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
      "Flow POS treats connectivity as a luxury: the desktop client, local database and API must behave reliably when the network is unavailable. The engineering focus includes local state, permissions and audit trails.",
    implemented: [
      "Desktop application shell built with Electron and React + TypeScript.",
      "Local SQLite database for offline operation.",
      "REST API layer built with Python and FastAPI.",
      "Authentication and role-based access control.",
      "Audit logging of operational actions.",
      "Inventory and sales management workflows.",
    ],
    planned: [
      "Broader deployment across business environments.",
      "Additional reporting and integration features.",
    ],
    screenshots: 3,
    repo: null,
    featured: true,
  },

  // 04 — EduAI
  {
    id: "eduai",
    index: "04",
    title: "EduAI",
    org: "Academic team project",
    category: "aiml",
    categories: ["aiml", "web"],
    status: "Completed",
    statusTone: "cyan",
    statusNote: "Completed",
    summary:
      "An AI-powered adaptive learning platform for Sri Lankan G.C.E. Ordinary Level students, with a backend-focused contribution from my team role.",
    stack: ["Next.js", "Node.js", "Express.js", "PostgreSQL", "Google Gemini", "OpenAI", "Tailwind CSS"],
    features: [
      "AI-assisted tutoring",
      "Adaptive learning concept",
      "Smart study planning",
      "24/7 self-learning access",
      "Backend application engine",
      "Vercel deployment",
    ],
    overview:
      "EduAI supports O/L examination preparation through personalized learning, AI tutoring and smart study planning. I participated as a backend-focused team member and helped build the core application engine.",
    implemented: [
      "Built team application functionality with a primary focus on the backend.",
      "Integrated educational platform services with AI providers.",
      "Contributed to the core application engine.",
      "Deployed the public project to Vercel.",
    ],
    planned: [
      "Document individual backend modules and implementation details more precisely.",
      "Confirm the exact scope of assessment, analytics and quiz modules.",
    ],
    screenshots: 0,
    repo: "https://github.com/fahamfhm/Education_Platform",
    live: "https://eduai-usjp.vercel.app/",
    featured: true,
  },

  // 05 — SEDO
  {
    id: "sedo",
    index: "05",
    title: "SEDO",
    org: "Social & Educational Development Organization",
    category: "web",
    categories: ["web"],
    status: "Completed",
    statusTone: "cyan",
    statusNote: "Completed",
    summary:
      "A full-stack nonprofit organization website with membership subscriptions, event management, news publishing and a gallery.",
    stack: ["React", "Laravel", "MySQL"],
    features: [
      "Public organization landing page",
      "Monthly membership subscriptions",
      "Event management",
      "News publishing",
      "Activity gallery",
      "Organization information",
    ],
    overview:
      "SEDO gives a nonprofit organization a professional digital presence and supports its recurring membership model and organizational communications.",
    implemented: [
      "Developed the public-facing React website.",
      "Built organization-oriented functionality with Laravel.",
      "Integrated MySQL database services.",
      "Implemented digital support for membership subscriptions.",
      "Organized events, news and gallery content.",
    ],
    screenshots: 0,
    repo: null,
    featured: false,
  },

  // 06 — Smart Restaurant
  placeholder(
    "smart-restaurant",
    "06",
    "Smart Restaurant"
  ),

  // 07 — Paparazi
  {
    id: "paparazi",
    index: "07",
    title: "Paparazi",
    org: "Paparazi Films",
    category: "web",
    categories: ["web"],
    status: "Completed",
    statusTone: "cyan",
    statusNote: "Completed",
    summary:
      "A Next.js landing page independently designed and developed for a friend's creative film studio.",
    stack: ["Next.js"],
    features: [
      "Studio landing page",
      "UI/UX design",
      "Responsive website layout",
      "Frontend implementation",
      "Creative brand presentation",
    ],
    overview:
      "Paparazi establishes an online presence for a creative studio through a dedicated landing page that introduces the brand and provides a professional entry point for visitors.",
    implemented: [
      "Handled the complete project independently.",
      "Designed the UI and page structure.",
      "Implemented the website in Next.js.",
      "Delivered the public creative studio landing page.",
    ],
    screenshots: 0,
    repo: null,
    live: "https://paparazi-one.vercel.app/",
    featured: true,
  },

  // 08 — Inventory Management
  {
    id: "inventory-management",
    index: "08",
    title: "Inventory Management System",
    org: "BPO client engagement",
    category: "web",
    categories: ["web"],
    status: "Completion status to be confirmed",
    statusTone: "amber",
    statusNote: "Full-stack",
    summary:
      "An independently developed full-stack inventory application for rack and stock management in a BPO company client context.",
    stack: ["React", "Node.js", "Express.js", "PostgreSQL"],
    features: [
      "Rack management",
      "Storage rack organization",
      "Stock management",
      "Inventory updates",
      "Frontend development",
      "Backend and database integration",
    ],
    overview:
      "This application digitizes rack and stock management for a BPO company's client. I independently developed the frontend, backend and PostgreSQL integration.",
    implemented: [
      "Built rack and storage organization workflows.",
      "Built stock information and inventory update functionality.",
      "Implemented the React frontend.",
      "Integrated the Node.js and Express.js backend.",
      "Integrated PostgreSQL for inventory records.",
    ],
    screenshots: 0,
    repo: null,
    featured: false,
  },

  // 09 — Portfolio
  {
    id: "portfolio",
    index: "09",
    title: "Personal Portfolio",
    org: "Faham Fahim",
    category: "web",
    categories: ["web"],
    status: "In development",
    statusTone: "amber",
    statusNote: "Active",
    summary:
      "A professional portfolio presenting software engineering, cybersecurity, entrepreneurship and technical work.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    features: [
      "Professional project case studies",
      "Cybersecurity portfolio",
      "Software engineering experience",
      "Skills and credentials",
      "Dark visual interface",
      "Responsive presentation",
    ],
    overview:
      "This portfolio presents my professional identity, project work, technical skills and business experience through a structured dark-themed interface.",
    implemented: [
      "Built the portfolio interface with React, TypeScript and Vite.",
      "Added project index and project detail views.",
      "Structured sections for skills, experience, credentials and contact.",
    ],
    planned: [
      "Confirm final domain and deployment details.",
      "Add final project evidence and screenshots.",
    ],
    screenshots: 0,
    repo: "https://github.com/fahamfhm/Portfolio_faham",
  },

  // 10 — DCreate
  {
    id: "dcreate",
    index: "10",
    title: "DCreate",
    org: "Co-Founder",
    category: "web",
    categories: ["web"],
    status: "Operating SME",
    statusTone: "indigo",
    statusNote: "Co-Founder",
    summary:
      "A software development SME co-founded to deliver websites, applications and software engineering services.",
    stack: ["Web Development", "Application Development", "Software Engineering"],
    features: [
      "Website development",
      "Web application development",
      "Business digital solutions",
      "Client software delivery",
      "Software engineering services",
      "Collaborative business website",
    ],
    overview:
      "DCreate is a software development SME I co-founded with another founder. The business delivers digital solutions for web, application and software engineering requirements.",
    implemented: [
      "Co-founded the software development SME.",
      "Collaborated on design and development of the business website.",
      "Participated in software development and client delivery activities.",
    ],
    screenshots: 0,
    repo: null,
    live: "https://www.dcreate.cc/",
  },

  // 11 — Globus Groups
  {
    id: "globus-groups",
    index: "11",
    title: "Globus Groups",
    org: "Client project by DCreate",
    category: "web",
    categories: ["web"],
    status: "Completion status to be confirmed",
    statusTone: "amber",
    statusNote: "Client project",
    summary:
      "A full-stack business website delivered under DCreate to present an organization's services, products and franchise partners.",
    stack: ["React", "Node.js", "Express.js", "PostgreSQL"],
    features: [
      "Business landing page",
      "Services showcase",
      "Product showcase",
      "Franchise partner presentation",
      "Full-stack website",
      "Client collaboration",
    ],
    overview:
      "Globus Groups was a DCreate client engagement that created a centralized public business presentation platform. The original project identity remains even though the client's business name has changed.",
    implemented: [
      "Collaborated with the DCreate founder on website design and development.",
      "Built public business information and showcase sections.",
      "Presented services, products and franchise partners.",
      "Delivered the project as a full-stack client website.",
    ],
    screenshots: 0,
    repo: "https://github.com/DCreates/Globus-Final",
  },

  // 12 — Unique Tanery
  {
    id: "unique-tanery",
    index: "12",
    title: "Unique Tanery",
    org: "Client project by DCreate",
    category: "web",
    categories: ["web"],
    status: "Completion status to be confirmed",
    statusTone: "amber",
    statusNote: "Client project",
    summary:
      "A handmade leather products business website with product presentation, e-commerce and integrated payment functionality.",
    stack: ["Next.js", "Node.js", "Express.js", "PostgreSQL"],
    features: [
      "Business landing page",
      "Handmade product showcase",
      "E-commerce storefront",
      "Online purchasing",
      "Payment integration",
      "PostgreSQL backend",
    ],
    overview:
      "Unique Tanery is a DCreate client platform for a handmade leather products business, combining brand presentation and online commerce with payment support.",
    implemented: [
      "Built the overall client platform under DCreate.",
      "Combined public business presentation with product showcasing.",
      "Added e-commerce and integrated payment capabilities.",
      "Used Next.js, Node.js, Express.js and PostgreSQL.",
    ],
    screenshots: 0,
    repo: null,
    live: "https://uniquetanery.lk/",
    featured: true,
  },

  // 13 — Mini SOC SIEM
  {
    id: "mini-soc-siem",
    index: "13",
    title: "Mini SOC – SIEM",
    category: "cybersecurity",
    categories: ["cybersecurity", "network"],
    status: "Active practical project",
    statusTone: "cyan",
    statusNote: "Active",
    summary:
      "A virtualised security monitoring environment built to understand how a SOC collects, monitors and investigates endpoint security events.",
    stack: [
      "VMware Workstation",
      "Ubuntu Server",
      "Windows 11",
      "Wazuh SIEM",
      "Sysmon",
      "Windows Event Logs",
    ],
    features: [
      "Wazuh deployed on Ubuntu Server",
      "Windows endpoint monitoring integration",
      "Sysmon configured for Windows telemetry",
      "Windows event collection forwarded to Wazuh",
      "Centralised security alert review",
      "Security event investigation practice",
      "File Integrity Monitoring",
      "Custom detection rule development",
    ],
    overview:
      "This lab reproduces the core structure of a small security operations centre. Endpoints generate telemetry, agents forward events, and a central platform processes and presents them for investigation. The goal is understanding the monitoring pipeline end to end.",
    implemented: [
      "Deployed Wazuh on an Ubuntu Server virtual machine.",
      "Integrated a Windows 11 endpoint for monitoring.",
      "Configured Sysmon to produce detailed Windows telemetry.",
      "Connected Windows event collection to Wazuh.",
      "Investigated failed login events.",
      "Explored process creation and termination monitoring.",
      "Examined centralised security alerts.",
      "Practised basic security event investigation.",
    ],
    workflow: [
      {
        step: "01 · Generate",
        detail:
          "Activity happens on the Windows endpoint, including logons and process creation.",
      },
      {
        step: "02 · Collect",
        detail:
          "Sysmon and Windows Event Logs record activity as structured events.",
      },
      {
        step: "03 · Forward",
        detail:
          "The Wazuh agent forwards events to the Ubuntu Server manager.",
      },
      {
        step: "04 · Normalise",
        detail:
          "Wazuh decodes and indexes events for centralised searching.",
      },
      {
        step: "05 · Detect",
        detail:
          "Detection rules identify patterns such as repeated failed authentication attempts.",
      },
      {
        step: "06 · Investigate",
        detail:
          "Events are examined using host, user, process and related context.",
      },
    ],
    lessons: [
      "Telemetry quality directly affects investigation quality.",
      "SIEM platforms depend on effective detection rules and analyst investigation.",
      "Centralised monitoring helps understand event normalisation.",
      "Failed-login investigation is a starting point for security monitoring.",
    ],
    diagram: "soc",
    screenshots: 4,
    repo: null,
    featured: true,
  },

  // 14 — ATM Security Monitoring
  {
    id: "atm-security-monitoring",
    index: "14",
    title: "ATM Security Monitoring System",
    category: "cybersecurity",
    categories: ["cybersecurity", "iot", "network"],
    status: "Details to be added",
    statusTone: "muted",
    statusNote: "Documentation pending",
    summary:
      "A dedicated ATM security monitoring project. Technical scope, architecture and implementation details are yet to be documented.",
    stack: [],
    features: [],
    overview:
      "This project is maintained separately from Mini SOC – SIEM. Its monitoring objectives, ATM environment, security architecture, detection capabilities and implementation details will be documented once confirmed.",
    planned: [
      "Document project objectives and security requirements.",
      "Define the ATM monitoring architecture.",
      "Document monitoring components and technologies.",
      "Add verified implementation details and screenshots.",
    ],
    screenshots: 0,
    repo: null,
  },
];
