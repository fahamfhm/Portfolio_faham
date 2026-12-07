import type { LucideIcon } from "lucide-react";
import {
  Code2,
  Database,
  KeyRound,
  Monitor,
  MonitorActivity,
  Radar,
  ShieldCheck,
  Terminal,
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
  SiPydantic,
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
} from "react-icons/si";
import { FaWindows } from "react-icons/fa6";
import { VscVscode } from "react-icons/vsc";
import SectionHead from "@/components/SectionHead";
import { professionalSkillGroups, technologyStack, tools } from "@/data/site";

const brandIcons: Record<string, IconType> = {
  Wireshark: SiWireshark,
  "Kali Linux": SiKalilinux,
  "Ubuntu Linux": SiUbuntu,
  "Ubuntu Server": SiUbuntu,
  "Windows 11": FaWindows,
  "VMware Workstation": SiVmware,
  "Visual Studio Code": VscVscode,
  Git: SiGit,
  GitHub: SiGithub,
  Postman: SiPostman,
  Python: SiPython,
  FastAPI: SiFastapi,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  Java: SiOpenjdk,
  PHP: SiPhp,
  "React.js": SiReact,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  Laravel: SiLaravel,
  Electron: SiElectron,
  HTML5: SiHtml5,
  CSS3: SiCss,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  MongoDB: SiMongodb,
  SQLite: SiSqlite,
  SQLAlchemy: SiSqlalchemy,
  Pydantic: SiPydantic,
};

const brandColors: Record<string, string> = {
  Wireshark: "#1679a7",
  "Kali Linux": "#557c94",
  "Ubuntu Linux": "#e95420",
  "Ubuntu Server": "#e95420",
  "Windows 11": "#0078d4",
  "VMware Workstation": "#607078",
  "Visual Studio Code": "#007acc",
  Git: "#f05032",
  GitHub: "#f0f6fc",
  Postman: "#ff6c37",
  Python: "#3776ab",
  FastAPI: "#009688",
  JavaScript: "#f7df1e",
  TypeScript: "#3178c6",
  Java: "#ed8b00",
  PHP: "#777bb4",
  "Node.js": "#5fa04e",
  "Express.js": "#f0f0f0",
  Laravel: "#ff2d20",
  Electron: "#9feaf9",
  HTML5: "#e34f26",
  CSS3: "#663399",
  "React.js": "#61dafb",
  PostgreSQL: "#4169e1",
  MySQL: "#4479a1",
  MongoDB: "#47a248",
  SQLite: "#003b57",
  SQLAlchemy: "#d71f00",
  Pydantic: "#e92063",
};

const conceptIcons: Record<string, LucideIcon> = {
  Wazuh: ShieldCheck,
  Sysmon: MonitorActivity,
  Nmap: Radar,
  "Windows Event Viewer": Monitor,
  "Windows Defender Firewall": ShieldCheck,
  PowerShell: Terminal,
  "Linux Terminal": Terminal,
  SSH: KeyRound,
  SQL: Database,
  Alembic: Database,
};

function renderSkillIcon(label: string) {
  const BrandIcon = brandIcons[label];
  if (BrandIcon) {
    return <BrandIcon size={26} color={brandColors[label]} aria-hidden="true" />;
  }

  const Icon = conceptIcons[label] ?? Code2;
  return <Icon size={26} aria-hidden="true" />;
}

const technologyItems = [...tools, ...technologyStack];

const professionalSkillCount = professionalSkillGroups.reduce(
  (count, group) => count + group.items.length,
  0
);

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

        <ul className="skills-icon-list" aria-label="Tools and technologies">
          {technologyItems.map((item) => (
            <li key={item}>
              <span
                className="skills-tech-icon"
                role="img"
                aria-label={item}
                title={item}
                tabIndex={0}
              >
                <span className="skills-tech-icon-glyph" aria-hidden="true">
                  {renderSkillIcon(item)}
                </span>
              </span>
            </li>
          ))}
        </ul>

        <section className="skills-capabilities" aria-labelledby="skills-capabilities-title">
          <header className="skills-capabilities-head">
            <div>
              <p className="skills-card-label">02 / ALL SKILLS</p>
              <h3 id="skills-capabilities-title">Skills in practice</h3>
            </div>
            <span>{String(professionalSkillCount).padStart(2, "0")} SKILLS</span>
          </header>

          <div className="skills-category-grid">
            {professionalSkillGroups.map((group, index) => (
              <article className="card skills-category-card" data-reveal key={group.label}>
                <header className="skills-category-head">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h4>{group.label}</h4>
                  <span>{String(group.items.length).padStart(2, "0")}</span>
                </header>
                <ul className="skills-capability-list" aria-label={group.label}>
                  {group.items.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
