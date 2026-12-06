import { useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Code2, Database, KeyRound, Monitor, MonitorActivity, Radar, ShieldCheck, Terminal } from "lucide-react";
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
    return <BrandIcon size={24} color={brandColors[label]} aria-hidden="true" />;
  }

  const Icon = conceptIcons[label] ?? Code2;
  return <Icon size={24} aria-hidden="true" />;
}

function SkillOrbit({
  items,
  title,
  subtitle,
  tone,
}: {
  items: string[];
  title: string;
  subtitle: string;
  tone: "tools" | "stack";
}) {
  return (
    <div className={`skill-orbit skill-orbit--${tone}`}>
      <svg className="skill-orbit-track" viewBox="0 0 400 400" aria-hidden="true">
        <circle cx="200" cy="200" r="156" />
      </svg>
      <div className="orbit-center">
        <h3>{title}</h3>
        <span>{subtitle}</span>
      </div>
      <ul className="orbit-items" aria-label={`${title} ${subtitle}`}>
        {items.map((item, index) => {
          const angle = -Math.PI / 2 + (index * 2 * Math.PI) / items.length;
          const left = 50 + Math.cos(angle) * 39;
          const top = 50 + Math.sin(angle) * 39;

          return (
            <li
              className="orbit-item"
              key={item}
              aria-label={item}
              style={{ left: `${left}%`, top: `${top}%` }}
            >
              <span className="orbit-item-content">
                <span className="skill-icon">{renderSkillIcon(item)}</span>
                <span className="skill-tooltip" aria-hidden="true">
                  {item}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Skills() {
  const [activePanel, setActivePanel] = useState(0);
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const steps = stepRefs.current.filter((step): step is HTMLDivElement => step !== null);
    const updateFromScrollPosition = () => {
      const focusLine = window.innerHeight * 0.5;
      const activeIndex = steps.findIndex((step) => {
        const bounds = step.getBoundingClientRect();
        return bounds.top <= focusLine && bounds.bottom >= focusLine;
      });

      if (activeIndex >= 0) {
        setActivePanel(activeIndex);
      } else if (steps.length > 0) {
        const firstStep = steps[0].getBoundingClientRect();
        const lastStep = steps[steps.length - 1].getBoundingClientRect();
        if (focusLine < firstStep.top) setActivePanel(0);
        else if (focusLine > lastStep.bottom) setActivePanel(steps.length - 1);
      }
    };

    updateFromScrollPosition();
    window.addEventListener("scroll", updateFromScrollPosition, { passive: true });
    window.addEventListener("resize", updateFromScrollPosition);
    return () => {
      window.removeEventListener("scroll", updateFromScrollPosition);
      window.removeEventListener("resize", updateFromScrollPosition);
    };
  }, []);

  const panelState = (index: number) =>
    activePanel === index ? "is-active" : activePanel > index ? "is-exited" : "is-upcoming";

  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="wrap">
        <SectionHead
          titleId="skills-title"
          kicker="Technical skills — my toolkit"
          title="From packets to platforms."
          epigraph="From network analysis and security monitoring to software engineering and database design, this is the toolkit I’m building."
        />

        <div className="skills-story">
          <div className="skills-story-stage">
            <article
              className={`skills-story-panel skills-story-panel--ecosystem ${panelState(0)}`}
              aria-label="Tools and technology stack"
            >
              <div className="skills-story-row">
                <div className="card skills-panel skills-story-card">
                  <header className="skills-panel-head">
                    <h3 id="skills-tools-title">WHAT I WORK WITH</h3>
                    <span>01 / 02</span>
                  </header>
                  <div className="skills-panel-details">
                    <SkillOrbit items={tools} title="TOOLS" subtitle="ECOSYSTEM" tone="tools" />
                  </div>
                </div>

                <div className="card skills-panel skills-story-card">
                  <header className="skills-panel-head">
                    <h3 id="skills-stack-title">WHAT I BUILD WITH</h3>
                    <span>01 / 02</span>
                  </header>
                  <div className="skills-panel-details">
                    <SkillOrbit
                      items={technologyStack}
                      title="STACK"
                      subtitle="TECHNOLOGY"
                      tone="stack"
                    />
                  </div>
                </div>
              </div>
            </article>

            <article
              className={`skills-story-panel skills-story-panel--professional ${panelState(1)}`}
              aria-labelledby="skills-professional-title"
            >
              <div className="card skills-panel skills-story-card professional-skills">
                <header className="skills-panel-head">
                  <h3 id="skills-professional-title">WHAT I CAN DO</h3>
                  <span>02 / 02</span>
                </header>
                <div className="skills-panel-details">
                  <div className="professional-skill-groups">
                    {professionalSkillGroups.map((group) => (
                      <section className="professional-skill-group" key={group.label}>
                        <h4>{group.label}</h4>
                        <p className="skill-hashtags">
                          {group.items.map((skill) => (
                            <span className="skill-hashtag" key={skill}>
                              <span className="skill-hashtag-box">
                                <span className="skill-hash">#</span>
                                {skill}
                              </span>
                            </span>
                          ))}
                        </p>
                      </section>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </div>

          <div className="skills-story-steps" aria-hidden="true">
            {[0, 1].map((step) => (
              <div
                className="skills-story-step"
                key={step}
                ref={(element) => {
                  stepRefs.current[step] = element;
                }}
              />
            ))}
            <div className="skills-story-tail" />
          </div>
        </div>
      </div>
    </section>
  );
}
