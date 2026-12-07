import alAzharLogo from "@/assets/images/institutions/al-azhar-college-hemmatagama.jpg";
import alBadriyaLogo from "@/assets/images/institutions/al-badriya-mv-kahatowita.jpg";
import aiSkillsFest2026Badge from "@/assets/images/credentials/ai-skills-fest-2026.png";
import awsAcademyCloudFoundationsBadge from "@/assets/images/credentials/aws-academy-cloud-foundations.png";
import universityOfPeopleLogo from "@/assets/images/institutions/university-of-the-people.jpg";
import universityOfSriJayewardenepuraLogo from "@/assets/images/institutions/university-of-sri-jayewardenepura.png";
import britishWayLogo from "@/assets/images/organizations/british-way-english-academy.png";
import ciscoIntroductionToCybersecurityBadge from "@/assets/images/credentials/cisco-introduction-to-cybersecurity.png";
import ciscoJavaScriptEssentials1Badge from "@/assets/images/credentials/cisco-javascript-essentials-1.png";
import ciscoJavaScriptEssentials2Badge from "@/assets/images/credentials/cisco-javascript-essentials-2.png";
import ciscoNetworkingBasicsBadge from "@/assets/images/credentials/cisco-networking-basics.png";
import ciscoNetworkingDevicesBadge from "@/assets/images/credentials/cisco-networking-devices-initial-configuration.png";
import disruptAsiaLogo from "@/assets/images/organizations/disrupt-asia.png";
import gamageRecruitersLogo from "@/assets/images/organizations/gamage-recruiters.png";
import ictsUsjLogo from "@/assets/images/organizations/icts-usj.jpg";
import ieeeComputerSocietyUsjLogo from "@/assets/images/organizations/ieee-cs-usj.jpg";
import ieeeEmbsUsjLogo from "@/assets/images/organizations/ieee-embs-usj.jpg";
import itStarterLogo from "@/assets/images/organizations/it-starter.png";
import muslimMajlisUsjLogo from "@/assets/images/organizations/muslim-majlis-usj.jpg";
import opswatIcipBadge from "@/assets/images/credentials/opswat-icip.png";
import sedoKahatowitaLogo from "@/assets/images/organizations/sedo-kahatowita.png";
import universityOfMoratuwaLogo from "@/assets/images/organizations/university-of-moratuwa.jpg";

export interface NavItem {
  id: string;
  label: string;
  index: string;
}

export const nav: NavItem[] = [
  { id: "home", label: "Home", index: "00" },
  { id: "about", label: "About", index: "01" },
  { id: "work-credentials", label: "Experience", index: "02" },
  { id: "skills", label: "Skills", index: "03" },
  { id: "projects", label: "Projects", index: "04" },
  { id: "credentials", label: "Credentials", index: "05" },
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
  logo: string;
}

export const educationHistory: EducationEntry[] = [
  {
    period: "2026 — Present",
    qualification: "Bachelor of Bussiness Administration (BBA)",
    institution: "University of the People",
    logo: universityOfPeopleLogo,
  },
  {
    period: "2024 — Present",
    qualification: "Bachelor of ICT (Honours) — Network Technology",
    institution: "University of Sri Jayewardenepura",
    logo: universityOfSriJayewardenepuraLogo,
  },
  {
    period: "2021 — 2023",
    qualification: "GCE A/L (E Tech)",
    institution: "KG/MW Al Azhar NS ",
    logo: alAzharLogo,
  },
  {
    period: "2009 — 2019",
    qualification: "GCE O/L",
    institution: "WP/GM Al Badriya MV ",
    logo: alBadriyaLogo,
  },
];

export interface ProfessionalQualification {
  title: string;
  year: string;
  issuer: string;
  logo: string;
}

export const professionalQualifications: ProfessionalQualification[] = [
  {
    title: "Trainee Full-Stack Development",
    year: "2023",
    issuer: "University of Moratuwa",
    logo: universityOfMoratuwaLogo,
  },
  {
    title: "Diploma in English",
    year: "2020",
    issuer: "British Way English Academy",
    logo: britishWayLogo,
  },
];

export interface ExperienceTimelineEntry {
  period: string;
  role: string;
  organization: string;
  arrangement?: string;
  logo?: string;
  logoLabel?: string;
  summary: string;
}

export const professionalWorkExperience: ExperienceTimelineEntry[] = [
  {
    period: "Oct 2025 — Mar 2026",
    role: "Software Engineering Intern",
    organization: "IT Starter (Pvt) Ltd",
    arrangement: "Internship · Hybrid",
    logo: itStarterLogo,
    summary:
      "At IT Starter, I built web applications with Laravel and PHP, added middleware for secure request handling, and contributed to frontend development and testing on the Moto project. The role strengthened my experience in full-stack delivery, software testing and scalable solution design.",
  },
  {
    period: "Feb 2025 — Aug 2026",
    role: "Software Engineering Intern",
    organization: "Gamage Recruiters (Pvt) Ltd",
    arrangement: "Internship · Remote",
    logo: gamageRecruitersLogo,
    summary:
      "At Gamage Recruiters, I developed responsive interfaces with React, Tailwind CSS and JavaScript in a MERN environment. I collaborated with backend developers on REST APIs and delivered Google OAuth, task CRUD and PDF generation, while optimizing layouts and component performance across devices.",
  },
];

export const volunteerExperience: ExperienceTimelineEntry[] = [
  {
    period: "May 2025 — Present",
    role: "EXCO Member",
    organization: "Undergraduates Association — Kahatowita",
    logoLabel: "UA",
    summary:
      "I volunteer as an EXCO Member with the Undergraduates Association in Kahatowita, contributing to its student community.",
  },
  {
    period: "Jan 2025 — Present",
    role: "Media and Marketing Crew",
    organization: "Muslim Majlis — University of Sri Jayewardenepura",
    logo: muslimMajlisUsjLogo,
    summary:
      "I contribute to the Muslim Majlis at the University of Sri Jayewardenepura as part of its Media and Marketing Crew.",
  },
  {
    period: "Jan 2021 — Present",
    role: "Technical Lead",
    organization: "SEDO_Kahatowita",
    logo: sedoKahatowitaLogo,
    summary:
      "I serve as Technical Lead at SEDO_Kahatowita, providing technical leadership in a volunteer capacity.",
  },
  {
    period: "Dec 2025 — Apr 2026",
    role: "Finance Crew Member — CryptX 2.0",
    organization: "ICTS — Information and Communication Technology Society",
    logo: ictsUsjLogo,
    summary: "I served on the finance crew for CryptX 2.0, organized by ICTS.",
  },
  {
    period: "Sep 2025",
    role: "Volunteer OC",
    organization: "Disrupt Asia",
    logo: disruptAsiaLogo,
    summary:
      "I supported Disrupt Asia Innovation Festival 2025, an event for startups, technology enthusiasts and innovators.",
  },
  {
    period: "Jan 2025 — Dec 2025",
    role: "Media Crew Member",
    organization: "IEEE EMBS Student Branch Chapter — University of Sri Jayewardenepura",
    logo: ieeeEmbsUsjLogo,
    summary:
      "I was part of the Media Crew for the IEEE EMBS Student Branch Chapter at the University of Sri Jayewardenepura.",
  },
  {
    period: "Jan 2024 — Dec 2024",
    role: "Media and Marketing Team Member — Jpura Xtreme 2.0",
    organization: "IEEE CS Student Branch Chapter — University of Sri Jayewardenepura",
    logo: ieeeComputerSocietyUsjLogo,
    summary:
      "I served on the Media and Marketing Team for Jpura Xtreme 2.0 through the IEEE CS Student Branch Chapter.",
  },
  {
    period: "Oct 2023 — Jun 2024",
    role: "Volunteer Teacher",
    organization: "WP/GM Al-Badriya MV — Kahatowita",
    logo: alBadriyaLogo,
    summary:
      "I taught ICT to A/L students at WP/GM Al-Badriya MV in Kahatowita, connecting theory with practical learning and guiding them through advanced concepts and programming.",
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

export interface DigitalBadge {
  id: string;
  title: string;
  issuer: string;
  image: string;
  dateLabel: string;
}

export const digitalBadges: DigitalBadge[] = [
  {
    id: "aws-cloud-foundations",
    title: "AWS Academy Graduate - Cloud Foundations - Training Badge",
    issuer: "Amazon Web Services Training and Certification",
    image: awsAcademyCloudFoundationsBadge,
    dateLabel: "Issued Nov 23, 2026",
  },
  {
    id: "ai-skills-fest-2026",
    title: "AI Skills Fest 2026",
    issuer: "Microsoft",
    image: aiSkillsFest2026Badge,
    dateLabel: "Issued Jun 19, 2026",
  },
  {
    id: "opswat-icip",
    title: "OPSWAT Introduction to Critical Infrastructure Protection (ICIP)",
    issuer: "OPSWAT",
    image: opswatIcipBadge,
    dateLabel: "Expires Jun 16, 2027",
  },
  {
    id: "cisco-networking-devices",
    title: "Networking Devices and Initial Configuration",
    issuer: "Cisco",
    image: ciscoNetworkingDevicesBadge,
    dateLabel: "Issued Jun 30, 2025",
  },
  {
    id: "cisco-javascript-essentials-1",
    title: "JavaScript Essentials 1",
    issuer: "Cisco",
    image: ciscoJavaScriptEssentials1Badge,
    dateLabel: "Issued Feb 25, 2024",
  },
  {
    id: "cisco-javascript-essentials-2",
    title: "JavaScript Essentials 2",
    issuer: "Cisco",
    image: ciscoJavaScriptEssentials2Badge,
    dateLabel: "Issued Feb 25, 2024",
  },
  {
    id: "cisco-networking-basics",
    title: "Networking Basics",
    issuer: "Cisco",
    image: ciscoNetworkingBasicsBadge,
    dateLabel: "Issued Jan 10, 2024",
  },
  {
    id: "cisco-introduction-to-cybersecurity",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco",
    image: ciscoIntroductionToCybersecurityBadge,
    dateLabel: "Issued Aug 15, 2023",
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
  email: "fahamfahim2003@gmail.com",
  linkedin: "https://www.linkedin.com/in/fahamfahim",
  github: "https://github.com/fahamfhm",
  location: "Sri Lanka",
  channels: [
    {
      id: "email",
      label: "Email",
      value: "fahamfahim2003@gmail.com",
      href: "mailto:fahamfahim2003@gmail.com",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "linkedin.com/in/fahamfahim",
      href: "https://www.linkedin.com/in/fahamfahim",
    },
    {
      id: "github",
      label: "GitHub",
      value: "github.com/fahamfhm",
      href: "https://github.com/fahamfhm",
    },
    { id: "location", label: "Location", value: "Sri Lanka", href: null },
  ],
};
