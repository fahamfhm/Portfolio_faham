import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import SectionHead from "@/components/SectionHead";
import { categoryLabels, filters, projects, type Category } from "@/data/projects";

interface ProjectsProps {
  onOpen: (id: string) => void;
}

export default function Projects({ onOpen }: ProjectsProps) {
  const [filter, setFilter] = useState<"all" | Category>("all");

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: projects.length };
    projects.forEach((p) => {
      map[p.category] = (map[p.category] ?? 0) + 1;
    });
    return map;
  }, []);

  const list = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="wrap">
        <SectionHead
          index="03"
          titleId="projects-title"
          kicker={`Projects — ${String(projects.length).padStart(2, "0")} entries`}
          title="Work that shows how I think"
          epigraph="Each entry states its real status: active, planned, learning or in progress. Nothing here is dressed up as deployed."
        />

        <div className="filter-bar" role="group" aria-label="Filter projects by discipline">
          {filters.map((f) => {
            const on = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                className={`filter-btn${on ? " is-active" : ""}`}
                aria-pressed={on}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
                <span className="cnt">{String(counts[f.id] ?? 0).padStart(2, "0")}</span>
              </button>
            );
          })}
          <span className="filter-note" aria-live="polite">
            {String(list.length).padStart(2, "0")} shown
          </span>
        </div>

        <div className="proj-grid" key={filter}>
          {list.length === 0 ? (
            <p className="empty-state">No projects in this category yet.</p>
          ) : (
            list.map((p, i) => (
              <article
                className={`card proj-card${p.featured ? " proj-card--featured" : ""}`}
                key={p.id}
                style={{ "--i": i } as React.CSSProperties}
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest("button, a")) return;
                  onOpen(p.id);
                }}
              >
                <div className="pc-top">
                  <span className="pc-idx">{p.index}</span>
                  <span className={`status status--${p.statusTone}`}>{p.statusNote}</span>
                </div>

                <p className="pc-cat">{categoryLabels[p.category]}</p>
                <h3 className="pc-title">{p.title}</h3>
                {p.org ? <p className="pc-org">{p.org}</p> : null}
                <p className="pc-sum">{p.summary}</p>

                <ul className="pc-tags">
                  {p.stack.slice(0, 5).map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                  {p.stack.length > 5 ? <li>+{p.stack.length - 5} more</li> : null}
                </ul>

                <p className="pc-sublabel">Main features</p>
                <ul className="pc-features">
                  {p.features.slice(0, 3).map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                  {p.features.length > 3 ? (
                    <li className="is-more">+{p.features.length - 3} more in the dossier</li>
                  ) : null}
                </ul>

                <div className="pc-foot">
                  <button type="button" className="pc-open" onClick={() => onOpen(p.id)}>
                    View details
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                  <span className="pc-repo">Repo · to be added</span>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
