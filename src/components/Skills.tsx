import type { LucideIcon } from "lucide-react";
import {
  Boxes,
  Code2,
  Database,
  GitBranch,
  Globe,
  Radar,
  Server,
  ShieldCheck,
} from "lucide-react";
import SectionHead from "@/components/SectionHead";
import { skillGroups } from "@/data/site";

const icons: Record<string, LucideIcon> = {
  shield: ShieldCheck,
  radar: Radar,
  server: Server,
  boxes: Boxes,
  code: Code2,
  globe: Globe,
  database: Database,
  git: GitBranch,
};

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="wrap">
        <SectionHead
          index="02"
          titleId="skills-title"
          kicker="Technical skills — 08 categories"
          title="From packets to platforms."
          epigraph="From network analysis and security monitoring to software engineering and database design, this is the toolkit I’m building."
        />

        <div className="skills-grid">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.icon] ?? ShieldCheck;
            return (
              <article
                className={`card skill-group sg-${group.span}`}
                key={group.id}
                data-reveal
                style={{ "--i": i % 4 } as React.CSSProperties}
              >
                <div className="sg-head">
                  <span className="sg-ico" aria-hidden="true">
                    <Icon size={16} />
                  </span>
                  <h3 className="sg-title">{group.group}</h3>
                  <span className="sg-count">{String(group.items.length).padStart(2, "0")}</span>
                </div>
                <ul className="tag-cloud">
                  {group.items.map((item) => (
                    <li className="tag" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
