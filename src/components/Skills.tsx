import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Boxes,
  Code2,
  Database,
  FileText,
  FingerprintPattern,
  Globe,
  LockKeyhole,
  Monitor,
  MonitorActivity,
  Network,
  ScanSearch,
  ShieldCheck,
  Terminal,
  Workflow,
} from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiCss,
  SiElectron,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiKalilinux,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiOpenjdk,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiSqlite,
  SiSqlalchemy,
  SiTypescript,
  SiUbuntu,
  SiVmware,
  SiWireshark,
  SiPydantic,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import SectionHead from "@/components/SectionHead";
import { skills } from "@/data/site";

const brandIcons: Record<string, IconType> = {
  "Wireshark": SiWireshark,
  "Kali Linux": SiKalilinux,
  "Ubuntu Linux": SiUbuntu,
  "VMware Workstation": SiVmware,
  Python: SiPython,
  FastAPI: SiFastapi,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  Java: SiOpenjdk,
  PHP: SiPhp,
  React: SiReact,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  Laravel: SiLaravel,
  Electron: SiElectron,
  "HTML5": SiHtml5,
  "CSS3": SiCss,
  "React.js": SiReact,
  SQLAlchemy: SiSqlalchemy,
  Pydantic: SiPydantic,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  MongoDB: SiMongodb,
  SQLite: SiSqlite,
  Git: SiGit,
  GitHub: SiGithub,
  "Visual Studio Code": VscVscode,
  Postman: SiPostman,
};

const brandColors: Record<string, string> = {
  Wireshark: "#1679a7",
  "Kali Linux": "#557c94",
  "Ubuntu Linux": "#e95420",
  "VMware Workstation": "#607078",
  Python: "#3776ab",
  FastAPI: "#009688",
  JavaScript: "#f7df1e",
  TypeScript: "#3178c6",
  Java: "#ed8b00",
  PHP: "#777bb4",
  React: "#61dafb",
  "Node.js": "#5fa04e",
  "Express.js": "#f0f0f0",
  Laravel: "#ff2d20",
  Electron: "#9feaf9",
  "HTML5": "#e34f26",
  "CSS3": "#663399",
  "React.js": "#61dafb",
  SQLAlchemy: "#d71f00",
  Pydantic: "#e92063",
  PostgreSQL: "#4169e1",
  MySQL: "#4479a1",
  MongoDB: "#47a248",
  SQLite: "#003b57",
  Git: "#f05032",
  GitHub: "#f0f6fc",
  "Visual Studio Code": "#007acc",
  Postman: "#ff6c37",
};

function renderSkillIcon(label: string) {
  const BrandIcon = brandIcons[label];
  if (BrandIcon) {
    return <BrandIcon size={20} color={brandColors[label]} aria-hidden="true" />;
  }

  const Icon = getConceptIcon(label);
  return <Icon size={18} aria-hidden="true" />;
}

function getConceptIcon(label: string): LucideIcon {
  if (/identity|permission|authentication/i.test(label)) {
    return FingerprintPattern;
  }
  if (/zero trust/i.test(label)) {
    return LockKeyhole;
  }
  if (
    /log|event|alert|incident|monitor|detection|failed login|brute-force|file integrity|response|correlation/i.test(
      label,
    )
  ) {
    return Activity;
  }
  if (/security|siem|soc|firewall|vulnerability|access|zero trust/i.test(label)) {
    return ShieldCheck;
  }
  if (/nmap|reconnaissance|scan|assessment/i.test(label)) {
    return ScanSearch;
  }
  if (/network|tcp\/ip|ip address|subnet|dns|dhcp|nat|port|service/i.test(label)) {
    return Network;
  }
  if (/windows/i.test(label)) {
    return Monitor;
  }
  if (/linux|ubuntu|powershell|ssh|command line/i.test(label)) {
    return Terminal;
  }
  if (/virtual|vmware/i.test(label)) {
    return Boxes;
  }
  if (/database|sql|data|foreign key/i.test(label)) {
    return Database;
  }
  if (/api|backend|server|integration/i.test(label)) {
    return Workflow;
  }
  if (/frontend|web|user interface|html|css|react/i.test(label)) {
    return Globe;
  }
  if (/git|debug|testing|postman|documentation|architecture/i.test(label)) {
    return FileText;
  }
  if (/sysmon|endpoint/i.test(label)) {
    return MonitorActivity;
  }
  if (/wazuh/i.test(label)) {
    return ShieldCheck;
  }
  return Code2;
}

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="wrap">
        <SectionHead
          titleId="skills-title"
          kicker="Technical skills — my toolkit"
          title="From packets to platforms."
          epigraph="From network analysis and security monitoring to software engineering and database design, this is the toolkit I’m building."
        />

        <ul className="skills-icons">
          {skills.map((item) => (
            <li className="skill-icon" key={item}>
              <span className="visually-hidden">{item}</span>
              {renderSkillIcon(item)}
              <span className="skill-tooltip" aria-hidden="true">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
