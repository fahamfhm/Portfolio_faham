import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SectionHead from "@/components/SectionHead";
import { categoryLabels, filters, projects, type Category } from "@/data/projects";

interface ProjectsProps {
  onOpen: (id: string) => void;
}

export default function Projects({ onOpen }: ProjectsProps) {
  const [filter, setFilter] = useState<"all" | Category>("all");
  const [selectedId, setSelectedId] = useState(
    projects.find((project) => project.featured)?.id ?? projects[0]?.id ?? ""
  );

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
  const selectedProject = list.find((project) => project.id === selectedId) ?? list[0];
  const selectedIndex = selectedProject
    ? list.findIndex((project) => project.id === selectedProject.id)
    : -1;

  const moveSelection = (step: number) => {
    if (list.length < 2 || selectedIndex < 0) return;
    const nextIndex = (selectedIndex + step + list.length) % list.length;
    setSelectedId(list[nextIndex].id);
  };

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="wrap">
        <SectionHead
          index="02"
          titleId="projects-title"
          kicker={`Projects — ${String(projects.length).padStart(2, "0")} entries`}
          title="Work that shows how I think"
          epigraph="Each entry states its real status: active, planned, learning or in progress. Nothing here is dressed up as deployed."
        />

        {selectedProject ? (
          <div
            className="project-showcase"
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured project carousel"
          >
            <div
              className={`project-showcase-visual project-showcase-visual--${selectedProject.category}`}
              key={`visual-${selectedProject.id}`}
              aria-hidden="true"
            >
              <div className="project-visual-ring" />
              <div className="project-visual-content">
                <div className="project-visual-top">
                  <span>Faham Fahim / Selected work</span>
                  <span>{selectedProject.index} — {String(projects.length).padStart(2, "0")}</span>
                </div>
                <span className="project-visual-index">{selectedProject.index}</span>
                <div className="project-visual-title">
                  <span>{categoryLabels[selectedProject.category]}</span>
                  <h3>{selectedProject.title}</h3>
                </div>
                <div className="project-visual-stack">
                  {selectedProject.stack.slice(0, 3).map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
            </div>

            <div
              className="project-showcase-info"
              key={`info-${selectedProject.id}`}
              aria-live="polite"
            >
              <div className="project-showcase-meta">
                <span className={`status status--${selectedProject.statusTone}`}>
                  {selectedProject.statusNote}
                </span>
                <span className="project-showcase-count">
                  {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                  {String(list.length).padStart(2, "0")}
                </span>
              </div>

              <p className="pc-cat">{categoryLabels[selectedProject.category]}</p>
              <h3 className="project-showcase-title">{selectedProject.title}</h3>
              {selectedProject.org ? (
                <p className="pc-org">{selectedProject.org}</p>
              ) : null}
              <p className="project-showcase-summary">{selectedProject.summary}</p>

              <ul className="project-showcase-stack" aria-label="Technology stack">
                {selectedProject.stack.slice(0, 5).map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>

              <button
                type="button"
                className="project-showcase-open"
                onClick={() => onOpen(selectedProject.id)}
              >
                Explore project
                <ArrowRight size={16} aria-hidden="true" />
              </button>

              <div className="project-showcase-controls">
                <button
                  type="button"
                  className="project-showcase-arrow"
                  aria-label="Previous project"
                  onClick={() => moveSelection(-1)}
                  disabled={list.length < 2}
                >
                  <ArrowLeft size={17} aria-hidden="true" />
                </button>
                <div className="project-showcase-pages" role="group" aria-label="Choose a featured project">
                  {list.map((project, index) => (
                    <button
                      type="button"
                      key={project.id}
                      className={`project-showcase-page${project.id === selectedProject.id ? " is-active" : ""}`}
                      aria-label={`Show project ${project.index}: ${project.title}`}
                      aria-pressed={project.id === selectedProject.id}
                      onClick={() => setSelectedId(project.id)}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="project-showcase-arrow"
                  aria-label="Next project"
                  onClick={() => moveSelection(1)}
                  disabled={list.length < 2}
                >
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ) : null}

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
