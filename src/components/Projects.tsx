import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import SectionHead from "@/components/SectionHead";
import { categoryLabels, projects } from "@/data/projects";
import useScrollProgressIndex from "@/hooks/useScrollProgressIndex";

interface ProjectsProps {
  onOpen: (id: string) => void;
  onViewAll: () => void;
}

export default function Projects({ onOpen, onViewAll }: ProjectsProps) {
  const featuredProjects = projects.filter((project) => project.featured);
  const fallbackIndex = 0;
  const { stageRef, stickyRef, activeIndex, navigateToIndex } =
    useScrollProgressIndex(featuredProjects.length);
  const selectedIndex = activeIndex ?? fallbackIndex;
  const selectedProject = featuredProjects[selectedIndex] ?? featuredProjects[0];

  const moveSelection = (step: number) => {
    if (featuredProjects.length < 2) return;
    const nextIndex =
      (selectedIndex + step + featuredProjects.length) % featuredProjects.length;
    navigateToIndex(nextIndex);
  };

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="wrap">
        <SectionHead
          index="04"
          titleId="projects-title"
          kicker={`Selected projects — ${String(featuredProjects.length).padStart(2, "0")} entries`}
          title="Work that shows how I think"
          epigraph="Each entry states its real status: active, planned, learning or in progress. Nothing here is dressed up as deployed."
        />

        {selectedProject ? (
          <div
            className="scroll-index-stage"
            ref={stageRef}
            style={{ "--scroll-item-count": featuredProjects.length } as React.CSSProperties}
          >
            <div className="scroll-index-sticky" ref={stickyRef}>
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
                      <span>{selectedProject.index} — {String(featuredProjects.length).padStart(2, "0")}</span>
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
                      {String(featuredProjects.length).padStart(2, "0")}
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
                      disabled={featuredProjects.length < 2}
                    >
                      <ArrowLeft size={17} aria-hidden="true" />
                    </button>
                    <div className="project-showcase-pages" role="group" aria-label="Choose a featured project">
                      {featuredProjects.map((project, index) => (
                        <button
                          type="button"
                          key={project.id}
                          className={`project-showcase-page${project.id === selectedProject.id ? " is-active" : ""}`}
                          aria-label={`Show project ${project.index}: ${project.title}`}
                          aria-pressed={project.id === selectedProject.id}
                          onClick={() => navigateToIndex(index)}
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
                      disabled={featuredProjects.length < 2}
                    >
                      <ArrowRight size={17} aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  className="project-showcase-view-all"
                  onClick={onViewAll}
                >
                  View all projects
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
