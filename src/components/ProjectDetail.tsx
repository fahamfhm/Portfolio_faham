import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowUpRight, GitBranch } from "lucide-react";
import SocDiagram from "@/components/SocDiagram";
import { categoryLabels, type Project } from "@/data/projects";

interface ProjectDetailProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const shots = Array.from({ length: project.screenshots }, (_, i) => i + 1);

  return (
    <div className="detail" role="dialog" aria-modal="true" aria-labelledby="detail-title">
      <div className="detail-bar">
        <span className="crumbs">
          Projects / {project.index} — {project.title}
        </span>
        <button type="button" className="detail-close" onClick={onClose} ref={closeRef}>
          Close dossier
          <span aria-hidden="true">✕</span>
        </button>
      </div>

      <div className="detail-body">
        <header className="detail-head">
          <p className="sec-kicker">
            Project {project.index} · {categoryLabels[project.category]}
          </p>
          <h2 className="detail-title" id="detail-title">
            {project.title}
          </h2>

          <div className="detail-meta">
            <span className={`status status--${project.statusTone}`}>{project.status}</span>
            <span className="mono">{project.org ?? "Personal / academic"}</span>
          </div>

          <p className="detail-lead">{project.summary}</p>
        </header>

        <div className="detail-grid">
          <div>
            <section className="d-block">
              <p className="d-kicker">Overview</p>
              <p>{project.overview}</p>
            </section>

            {project.diagram === "soc" ? (
              <section className="d-block">
                <p className="d-kicker">Architecture</p>
                <h3>How the lab is put together</h3>
                <SocDiagram />
              </section>
            ) : null}

            {project.implemented && project.implemented.length > 0 ? (
              <section className="d-block">
                <p className="d-kicker">Implementation</p>
                <h3>What has been done so far</h3>
                <ul className="d-list">
                  {project.implemented.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ) : null}

            {project.planned && project.planned.length > 0 ? (
              <section className="d-block">
                <p className="d-kicker">Planned scope</p>
                <h3>What is still to be built</h3>
                <ul className="d-list d-list--planned">
                  {project.planned.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="d-note d-note--warn" style={{ marginTop: 18 }}>
                  This part of the project is not complete. Nothing in this list is presented as
                  achieved work.
                </p>
              </section>
            ) : null}

            {project.areas && project.areas.length > 0 && !project.planned ? (
              <section className="d-block">
                <p className="d-kicker">Areas covered</p>
                <h3>What I work through</h3>
                <ul className="d-list">
                  {project.areas.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ) : null}

            {project.workflow && project.workflow.length > 0 ? (
              <section className="d-block">
                <p className="d-kicker">Detection &amp; investigation workflow</p>
                <h3>From activity on an endpoint to a question an analyst asks</h3>
                <div className="d-steps">
                  {project.workflow.map((s) => (
                    <div className="d-step" key={s.step}>
                      <b>{s.step}</b>
                      <span>{s.detail}</span>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            <section className="d-block">
              <p className="d-kicker">Screenshots</p>
              <h3>Evidence board</h3>
              {shots.length > 0 ? (
                <div className="shot-grid">
                  {shots.map((n) => (
                    <div className="shot" key={n}>
                      <b>Screenshot {String(n).padStart(2, "0")}</b>
                      <span>Pending upload</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="d-note d-note--warn">
                  No screenshots yet — they will be added here once the work can be shown
                  publicly.
                </p>
              )}
            </section>

            {project.lessons && project.lessons.length > 0 ? (
              <section className="d-block">
                <p className="d-kicker">Lessons learned</p>
                <h3>What the lab actually taught me</h3>
                <ul className="d-list">
                  {project.lessons.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ) : null}

            {project.category === "cybersecurity" ? (
              <p className="d-note">
                Scope note: this entry is documented only from the confirmed project scope.
                No detection accuracy figures, incident counts, exploit results or enterprise
                findings are claimed.
              </p>
            ) : null}
          </div>

          <aside className="detail-side" aria-label="Project metadata">
            <div className="d-side-card">
              <h4>Record</h4>
              <div className="d-side-row">
                <span>Index</span>
                <b>{project.index}</b>
              </div>
              <div className="d-side-row">
                <span>Status</span>
                <b>{project.status}</b>
              </div>
              <div className="d-side-row">
                <span>Discipline</span>
                <b>{categoryLabels[project.category]}</b>
              </div>
              <div className="d-side-row">
                <span>Screenshots</span>
                <b>{project.screenshots > 0 ? `${project.screenshots} slots` : "None yet"}</b>
              </div>
            </div>

            <div className="d-side-card">
              <h4>Technology stack</h4>
              <div className="tag-cloud">
                {project.stack.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="d-side-card">
              <h4>Links</h4>
              {project.repo ? (
                <a className="d-link" href={project.repo} target="_blank" rel="noreferrer">
                  GitHub repository
                  <GitBranch size={14} aria-hidden="true" />
                </a>
              ) : (
                <p className="d-link" aria-disabled="true">
                  GitHub repository — not public
                  <GitBranch size={14} aria-hidden="true" />
                </p>
              )}
              {project.live ? (
                <a className="d-link" href={project.live} target="_blank" rel="noreferrer">
                  Live website
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ) : (
                <p className="d-link" aria-disabled="true">
                  Live demo — not provided
                  <ArrowUpRight size={14} aria-hidden="true" />
                </p>
              )}
            </div>

            <button type="button" className="btn" onClick={onClose} style={{ width: "100%" }}>
              <ArrowLeft size={15} aria-hidden="true" />
              All projects
            </button>
          </aside>
        </div>
      </div>
    </div>
  );
}
