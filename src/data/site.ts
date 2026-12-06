export interface NavItem {
  id: string;
  label: string;
  index: string;
}

export const nav: NavItem[] = [
  { id: "home", label: "Home", index: "00" },
  { id: "about", label: "About", index: "01" },
  { id: "projects", label: "Projects", index: "02" },
  { id: "experience", label: "Experience", index: "03" },
  { id: "learning", label: "Learning", index: "04" },
  { id: "ventures", label: "Ventures", index: "05" },
  { id: "contact", label: "Contact", index: "06" },
];

export const profile = {
  name: "Faham Fahim",
  first: "FAHAM",
  last: "FAHIM",
  tagline: "Securing Technology. Engineering Solutions. Building the Future.",
  intro:
    "I'm an ICT undergraduate specializing in Network Technology, passionate about cybersecurity, network security, and software engineering. I enjoy exploring how systems work, understanding security threats, and building practical technology solutions.",
  positioning: [
    "Cybersecurity Enthusiast",
    "Network Technology Undergraduate",
    "Software Engineer",
    "Technology Entrepreneur",
  ],
  location: "Sri Lanka",
  focus: [
    { label: "Primary direction", value: "Cybersecurity · Red Team · SOC" },
    { label: "Secondary", value: "Software Engineering" },
    { label: "Building", value: "FlowSuite · DCreate" },
  ],
};

export interface EducationEntry {
  period: string;
  qualification: string;
  institution: string;
}

export const educationHistory: EducationEntry[] = [
  {
    period: "2026 — Present",
    qualification: "BBA",
    institution: "University of the People",
  },
  {
    period: "2024 — Present",
    qualification: "BICT (Hons) — Network Technology",
    institution: "University of Sri Jayewardenepura",
  },
  {
    period: "2021 — 2023",
    qualification: "GCE A/L (E Tech)",
    institution: "KG/MW Al Azhar NS — Hemmathagama",
  },
  {
    period: "2009 — 2019",
    qualification: "GCE O/L",
    institution: "WP/GM Al Badriya MV — Kahatowita",
  },
];

export interface ProfessionalQualification {
  title: string;
  year: string;
  issuer: string;
}

export const professionalQualifications: ProfessionalQualification[] = [
  { title: "Trainee Full-Stack Development", year: "2023", issuer: "UOM" },
  { title: "Diploma in English", year: "2020", issuer: "BWEA" },
];

export interface ExperienceTimelineEntry {
  period: string;
  role: string;
  organization: string;
  arrangement?: string;
  summary?: string;
  highlights?: string[];
}

export const professionalWorkExperience: ExperienceTimelineEntry[] = [
  {
    period: "Oct 2025 — Mar 2026",
    role: "Software Engineering Intern",
    organization: "IT Starter (Pvt) Ltd",
    arrangement: "Internship · Hybrid",
    highlights: [
      "Developed web applications using Laravel and PHP.",
      "Implemented middleware for security and request handling.",
      "Worked as a frontend developer and tester on the Moto project.",
      "Built hands-on experience in full-stack development, testing and scalable solution design.",
    ],
  },
  {
    period: "Feb 2025 — Aug 2026",
    role: "Software Engineering Intern",
    organization: "Gamage Recruiters (Pvt) Ltd",
    arrangement: "Internship · Remote",
    highlights: [
      "Developed responsive React, Tailwind CSS and JavaScript interfaces in a MERN environment.",
      "Collaborated with backend developers to integrate REST APIs.",
      "Implemented Google OAuth, task CRUD, PDF generation and responsive layouts.",
      "Optimized components for performance across devices.",
    ],
  },
];

export const volunteerExperience: ExperienceTimelineEntry[] = [
  {
    period: "May 2025 — Present",
    role: "EXCO Member",
    organization: "Undergraduates Association — Kahatowita",
    arrangement: "Ongoing volunteer role",
  },
  {
    period: "Jan 2025 — Present",
    role: "Media and Marketing Crew",
    organization: "Muslim Majlis — University of Sri Jayewardenepura",
    arrangement: "Ongoing volunteer role",
  },
  {
    period: "Jan 2021 — Present",
    role: "Technical Lead",
    organization: "SEDO_Kahatowita",
    arrangement: "Ongoing volunteer role",
  },
  {
    period: "Dec 2025 — Apr 2026",
    role: "Finance Crew Member — CryptX 2.0",
    organization: "ICTS — Information and Communication Technology Society",
    arrangement: "Volunteer",
  },
  {
    period: "Sep 2025",
    role: "Volunteer OC",
    organization: "Disrupt Asia",
    arrangement: "Volunteer",
    summary:
      "Supported Disrupt Asia Innovation Festival 2025 for startups, technology enthusiasts and innovators.",
  },
  {
    period: "Jan 2025 — Dec 2025",
    role: "Media Crew Member",
    organization: "IEEE EMBS Student Branch Chapter — University of Sri Jayewardenepura",
    arrangement: "Volunteer",
  },
  {
    period: "Dates not specified",
    role: "Media and Marketing Team Member — Jpura Xtreme 2.0",
    organization: "IEEE CS Student Branch Chapter — University of Sri Jayewardenepura",
    arrangement: "Volunteer",
  },
  {
    period: "Oct 2023 — Jun 2024",
    role: "Volunteer Teacher",
    organization: "WP/GM Al-Badriya MV — Kahatowita",
    arrangement: "Full-time · On-site",
    summary:
      "Taught ICT to A/L students, connecting theory with practical learning and guiding them through advanced concepts and programming.",
  },
];

export const statusStrip = [
  { led: "cyan", label: "Microsoft SC-100", value: "Passed · 870/1000" },
  { led: "cyan", label: "Mini SOC Lab", value: "Active project" },
  { led: "amber", label: "Red Team Lab", value: "In development" },
  { led: "indigo", label: "IT Starter (Pvt) Ltd", value: "Software eng. intern" },
];

export interface ProfessionalSkillGroup {
  label: string;
  items: string[];
}

export const professionalSkillGroups: ProfessionalSkillGroup[] = [
  {
    label: "Cybersecurity",
    items: [
      "Network Security",
      "SIEM Fundamentals",
      "Security Monitoring",
      "Endpoint Monitoring",
      "Log Collection and Analysis",
      "Security Event Analysis",
      "Incident Detection",
      "Incident Investigation Fundamentals",
      "File Integrity Monitoring (FIM)",
      "Brute-Force Attack Detection",
      "Vulnerability Assessment Fundamentals",
      "Network Reconnaissance",
      "Windows Security Monitoring",
      "Linux Security Fundamentals",
      "Firewall Configuration",
      "Identity and Access Management (IAM)",
      "Role-Based Access Control (RBAC)",
      "Authentication and Authorization",
      "Security Alert Investigation",
      "Security Incident Response Fundamentals",
      "Zero Trust Concepts",
      "Secure Software Development",
      "Audit Logging",
      "Access Control Management",
    ],
  },
  {
    label: "Networking & Infrastructure",
    items: [
      "TCP/IP Networking",
      "IP Addressing and Subnetting",
      "DNS and DHCP Fundamentals",
      "NAT Networking",
      "Network Troubleshooting",
      "Virtual Network Configuration",
      "Client-Server Architecture",
      "Linux System Administration",
      "Windows Administration",
      "Server Configuration",
      "Virtual Machine Management",
    ],
  },
  {
    label: "Software Engineering",
    items: [
      "Full-Stack Development",
      "Backend Development",
      "Frontend Development",
      "REST API Development",
      "API Integration",
      "Database Design",
      "Database Management",
      "Application Architecture",
      "Desktop Application Development",
      "Offline-First Application Development",
      "Authentication System Development",
      "Software Testing Fundamentals",
      "Application Debugging",
      "Technical Documentation",
    ],
  },
];

export const tools: string[] = [
  "Wazuh",
  "Sysmon",
  "Nmap",
  "Wireshark",
  "Kali Linux",
  "Windows Event Viewer",
  "Windows Defender Firewall",
  "Windows 11",
  "Ubuntu Linux",
  "Ubuntu Server",
  "VMware Workstation",
  "Visual Studio Code",
  "Git",
  "GitHub",
  "Postman",
  "PowerShell",
  "Linux Terminal",
  "SSH",
];

export const technologyStack: string[] = [
  "Python",
  "JavaScript",
  "TypeScript",
  "Java",
  "PHP",
  "SQL",
  "React.js",
  "HTML5",
  "CSS3",
  "FastAPI",
  "Node.js",
  "Express.js",
  "Laravel",
  "Electron",
  "SQLite",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "SQLAlchemy",
  "Alembic",
  "Pydantic",
];

export interface TimelineEntry {
  id: string;
  period: string;
  periodNote?: string;
  role: string;
  org: string;
  tone: "cyan" | "indigo" | "violet";
  summary: string;
  points: string[];
}

export const timeline: TimelineEntry[] = [
  {
    id: "it-starter",
    period: "Period",
    periodNote: "not specified",
    role: "Software Engineering Intern",
    org: "IT Starter (Pvt) Ltd",
    tone: "cyan",
    summary:
      "Hands-on internship covering the full loop of building and maintaining software with a delivery team.",
    points: [
      "Software development activities across assigned tasks and modules.",
      "Frontend development and implementation of user-facing interfaces.",
      "Backend API integration and REST API development.",
      "Database-driven application development.",
      "Debugging, troubleshooting and application testing.",
      "Collaborative software development workflows using shared repositories.",
    ],
  },
  {
    id: "studies",
    period: "2024",
    periodNote: "present",
    role: "BSc (Hons) Information and Communication Technology — Network Technology",
    org: "University of Sri Jayewardenepura · Faculty of Technology · Sri Lanka",
    tone: "indigo",
    summary:
      "Undergraduate studies focused on how networks are built, administered and defended.",
    points: [
      "Computer networks and network administration.",
      "Information security and cybersecurity.",
      "Operating systems and database systems.",
      "Network infrastructure and software engineering.",
    ],
  },
  {
    id: "flowsuite",
    period: "Founder",
    periodNote: "technology initiative",
    role: "Founder",
    org: "FlowSuite",
    tone: "violet",
    summary:
      "Product-building initiative developing software solutions and digital products — Flow POS and EdeXa.",
    points: [
      "Product direction and architecture decisions across the FlowSuite product line.",
      "Engineering work on Flow POS (desktop, offline-first) and EdeXa (education platform concept).",
    ],
  },
  {
    id: "dcreate",
    period: "Co-Founder",
    periodNote: "digital & creative",
    role: "Co-Founder",
    org: "DCreate",
    tone: "violet",
    summary: "A digital and creative technology initiative.",
    points: ["Details and public links to be added."],
  },
];

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  state: "passed" | "planned" | "placeholder";
  meta: string;
  note: string;
}

export const certifications: Certificate[] = [
  {
    id: "sc-100",
    title: "Microsoft SC-100 Examination",
    issuer: "Microsoft Cybersecurity Architect",
    state: "passed",
    meta: "870 / 1000 — Passed",
    note: "Examination result recorded as passed. The official Microsoft certification credential has not been issued or verified yet, so no credential badge is displayed here.",
  },
  {
    id: "labs",
    title: "Cybersecurity practical labs",
    issuer: "Self-directed",
    state: "planned",
    meta: "Ongoing",
    note: "Hands-on lab work: SIEM experimentation, endpoint telemetry, Linux administration and network analysis.",
  },
  {
    id: "pentest",
    title: "Penetration testing fundamentals",
    issuer: "Self-directed",
    state: "planned",
    meta: "Ongoing",
    note: "Structured learning of reconnaissance, enumeration and assessment methodology inside authorised lab environments.",
  },
  {
    id: "ctf",
    title: "Security research & CTF learning",
    issuer: "Self-directed",
    state: "planned",
    meta: "Ongoing",
    note: "Capture-the-flag practice and security research notes. No competition results are claimed.",
  },
  {
    id: "extra",
    title: "Additional certificates",
    issuer: "Pending verification",
    state: "placeholder",
    meta: "Placeholder",
    note: "Reserved for certificates that have not yet been verified. Entries will be added once the issuing documents are confirmed.",
  },
];

export interface Venture {
  id: string;
  name: string;
  role: string;
  url: string | null;
  description: string;
  products: { name: string; detail: string }[];
}

export const ventures: Venture[] = [
  {
    id: "flowsuite",
    name: "FlowSuite",
    role: "Founder",
    url: "https://flowsuite.cc",
    description:
      "FlowSuite is my technology initiative focused on developing software solutions and digital products — from desktop business systems to institutional platforms.",
    products: [
      {
        name: "Flow POS",
        detail: "Offline-first Windows point-of-sale system for business operations without continuous internet.",
      },
      {
        name: "EdeXa",
        detail: "Educational technology platform concept for digital institutional management and academic workflows.",
      },
    ],
  },
  {
    id: "dcreate",
    name: "DCreate",
    role: "Co-Founder",
    url: null,
    description:
      "A digital and creative technology initiative. Public website and social links are to be added once confirmed.",
    products: [],
  },
];

export const contact = {
  email: null as string | null,
  linkedin: null as string | null,
  github: null as string | null,
  location: "Sri Lanka",
  channels: [
    { id: "email", label: "Email", value: "Address to be provided", pending: true },
    { id: "linkedin", label: "LinkedIn", value: "Profile URL to be provided", pending: true },
    { id: "github", label: "GitHub", value: "Profile URL to be provided", pending: true },
    { id: "location", label: "Location", value: "Sri Lanka", pending: false },
  ],
};
