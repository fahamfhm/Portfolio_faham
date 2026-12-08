import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  categoryLabels,
  filters,
  projects,
  type Category,
  type Project,
} from "@/data/projects";

interface AllProjectsProps {
  onClose: () => void;
  onOpen: (id: string) => void;
}

export default function AllProjects({ onClose, onOpen }: AllProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<"all" | Category>("all");
  const visibleProjects = projects.filter((project) =>
    activeCategory === "all"
      ? true
      : (project.categories ?? [project.category]).includes(activeCategory)
  );

  const openProject = (project: Project) => onOpen(project.id);

  return (
    <main className="all-projects-page" aria-labelledby="all-projects-title">
      <div className="all-projects-head">
        <button type="button" className="all-projects-back" onClick={onClose}>
          <ArrowLeft size={16} aria-hidden="true" />
          Back to portfolio
        </button>
        <p className="sec-kicker">Complete project archive</p>
        <h1 id="all-projects-title">All projects</h1>
        <p>
          Explore the full project portfolio across software, web, desktop,
          cybersecurity and emerging technology work.
        </p>
      </div>

      <div className="all-projects-filter" role="group" aria-label="Filter projects">
        {filters.map((filter) => (
          <button
            type="button"
            key={filter.id}
            className={activeCategory === filter.id ? "is-active" : ""}
            aria-pressed={activeCategory === filter.id}
            onClick={() => setActiveCategory(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="all-projects-count" aria-live="polite">
        {String(visibleProjects.length).padStart(2, "0")} project
        {visibleProjects.length === 1 ? "" : "s"}
      </div>

      <div className="all-projects-grid">
        {visibleProjects.map((project) => (
          <article
            className={`all-project-card all-project-card--${project.category}`}
            key={project.id}
          >
            <button
              type="button"
              className="all-project-card-button"
              onClick={() => openProject(project)}
              aria-label={`Explore ${project.title}`}
            >
              <div className="all-project-card-meta">
                <span>{project.index}</span>
                <span>{categoryLabels[project.category]}</span>
              </div>
              <div className="all-project-card-body">
                {project.org ? <p className="pc-org">{project.org}</p> : null}
                <h2>{project.title}</h2>
                <p>{project.summary}</p>
                <ul aria-label="Technology stack">
                  {project.stack.slice(0, 4).map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </div>
              <span className="all-project-card-open">
                Explore project
                <ArrowRight size={15} aria-hidden="true" />
              </span>
            </button>
          </article>
        ))}
      </div>
    </main>
  );
}
