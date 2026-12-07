import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SectionHead from "@/components/SectionHead";
import { categoryLabels, projects } from "@/data/projects";

interface ProjectsProps {
  onOpen: (id: string) => void;
}

export default function Projects({ onOpen }: ProjectsProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const selectedIndexRef = useRef(-1);
  const [selectedId, setSelectedId] = useState(
    projects.find((project) => project.featured)?.id ?? projects[0]?.id ?? ""
  );

  const selectedProject = projects.find((project) => project.id === selectedId) ?? projects[0];
  const selectedIndex = selectedProject
    ? projects.findIndex((project) => project.id === selectedProject.id)
    : -1;
  selectedIndexRef.current = selectedIndex;

  useEffect(() => {
    let frame = 0;

    const updateSelectedProject = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const stage = stageRef.current;
        const sticky = stickyRef.current;
        if (!stage || !sticky || projects.length < 2) return;

        const stageTop = stage.getBoundingClientRect().top + window.scrollY;
        const scrollDistance = Math.max(1, stage.offsetHeight - sticky.offsetHeight);
        const progress = Math.min(
          1,
          Math.max(0, (window.scrollY - stageTop) / scrollDistance)
        );
        const nextIndex = Math.round(progress * (projects.length - 1));

        if (nextIndex !== selectedIndexRef.current) {
          selectedIndexRef.current = nextIndex;
          setSelectedId(projects[nextIndex].id);
        }
      });
    };

    window.addEventListener("scroll", updateSelectedProject, { passive: true });
    window.addEventListener("resize", updateSelectedProject);
    updateSelectedProject();

    return () => {
      window.removeEventListener("scroll", updateSelectedProject);
      window.removeEventListener("resize", updateSelectedProject);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const navigateToProject = (index: number) => {
    const stage = stageRef.current;
    const sticky = stickyRef.current;
    if (!stage || !sticky) {
      setSelectedId(projects[index].id);
      return;
    }

    const stageTop = stage.getBoundingClientRect().top + window.scrollY;
    const scrollDistance = Math.max(0, stage.offsetHeight - sticky.offsetHeight);
    const progress = projects.length > 1 ? index / (projects.length - 1) : 0;
    window.scrollTo({
      top: stageTop + scrollDistance * progress,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  const moveSelection = (step: number) => {
    if (projects.length < 2 || selectedIndex < 0) return;
    const nextIndex = (selectedIndex + step + projects.length) % projects.length;
    navigateToProject(nextIndex);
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
            className="project-scroll-stage"
            ref={stageRef}
            style={{ "--project-count": projects.length } as React.CSSProperties}
          >
            <div className="project-scroll-sticky" ref={stickyRef}>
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
                      {String(projects.length).padStart(2, "0")}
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
                      disabled={projects.length < 2}
                    >
                      <ArrowLeft size={17} aria-hidden="true" />
                    </button>
                    <div className="project-showcase-pages" role="group" aria-label="Choose a featured project">
                      {projects.map((project, index) => (
                        <button
                          type="button"
                          key={project.id}
                          className={`project-showcase-page${project.id === selectedProject.id ? " is-active" : ""}`}
                          aria-label={`Show project ${project.index}: ${project.title}`}
                          aria-pressed={project.id === selectedProject.id}
                          onClick={() => navigateToProject(index)}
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
                      disabled={projects.length < 2}
                    >
                      <ArrowRight size={17} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
