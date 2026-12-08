import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Search, X } from "lucide-react";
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
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const visibleProjects = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return projects.filter((project) => {
      const projectCategories = project.categories ?? [project.category];
      const matchesCategory =
        activeCategory === "all" || projectCategories.includes(activeCategory);
      const searchableText = [
        project.title,
        project.org,
        project.summary,
        project.status,
        categoryLabels[project.category],
        ...projectCategories.map((category) => categoryLabels[category]),
        ...project.stack,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      const matchesSearch =
        normalizedQuery.length === 0 || searchableText.includes(normalizedQuery);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const getCategoryCount = (category: "all" | Category) =>
    category === "all"
      ? projects.length
      : projects.filter((project) =>
          (project.categories ?? [project.category]).includes(category)
        ).length;

  const openProject = (project: Project) => onOpen(project.id);

  return (
    <main className="all-projects-page" aria-labelledby="all-projects-title">
      <div className="all-projects-head">
        <button type="button" className="all-projects-back" onClick={onClose}>
          <ArrowLeft size={16} aria-hidden="true" />
          Back to portfolio
        </button>
        <div className="all-projects-head-copy">
          <p className="sec-kicker">Complete project archive</p>
          <h1 id="all-projects-title">All projects</h1>
          <p>
            A complete view of my software, web, desktop, cybersecurity,
            network and emerging technology work.
          </p>
        </div>
        <div className="all-projects-total" aria-label={`${projects.length} total projects`}>
          <span>Total entries</span>
          <strong>{String(projects.length).padStart(2, "0")}</strong>
        </div>
      </div>

      <div className="all-projects-toolbar">
        <div className="all-projects-filter" role="group" aria-label="Filter projects">
          {filters.map((filter) => (
            <button
              type="button"
              key={filter.id}
              className={activeCategory === filter.id ? "is-active" : ""}
              aria-pressed={activeCategory === filter.id}
              onClick={() => setActiveCategory(filter.id)}
            >
              <span>{filter.label}</span>
              <b>{String(getCategoryCount(filter.id)).padStart(2, "0")}</b>
            </button>
          ))}
        </div>

        <label className="all-projects-search">
          <Search size={15} aria-hidden="true" />
          <span className="sr-only">Search projects</span>
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search projects"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear project search"
            >
              <X size={14} aria-hidden="true" />
            </button>
          ) : null}
        </label>
      </div>

      <div className="all-projects-results">
        <span aria-live="polite">
          {String(visibleProjects.length).padStart(2, "0")}{" "}
          {visibleProjects.length === 1 ? "project" : "projects"}
        </span>
        <span>
          {activeCategory === "all" ? "All categories" : categoryLabels[activeCategory]}
        </span>
      </div>

      {visibleProjects.length > 0 ? (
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
                  <span>Project {project.index}</span>
                  <span className={`status status--${project.statusTone}`}>
                    {project.statusNote}
                  </span>
                </div>
                <div className="all-project-card-body">
                  <div className="all-project-card-categories">
                    {(project.categories ?? [project.category]).map((category) => (
                      <span key={category}>{categoryLabels[category]}</span>
                    ))}
                  </div>
                  {project.org ? <p className="pc-org">{project.org}</p> : null}
                  <h2>{project.title}</h2>
                  <p className="all-project-card-summary">{project.summary}</p>
                  {project.stack.length > 0 ? (
                    <ul aria-label="Technology stack">
                      {project.stack.slice(0, 4).map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                  ) : (
                    <span className="all-project-card-pending">Stack to be documented</span>
                  )}
                </div>
                <span className="all-project-card-open">
                  Explore project
                  <ArrowRight size={15} aria-hidden="true" />
                </span>
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="all-projects-empty">
          <Search size={22} aria-hidden="true" />
          <h2>No matching projects</h2>
          <p>Try another category or clear the search.</p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("all");
              setSearchQuery("");
            }}
          >
            Reset filters
          </button>
        </div>
      )}
    </main>
  );
}
