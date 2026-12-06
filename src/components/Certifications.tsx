import { BookOpen, Check, Terminal } from "lucide-react";
import SectionHead from "@/components/SectionHead";
import { certifications } from "@/data/site";

const development = [
  "Cybersecurity practical labs",
  "Network security learning",
  "SIEM experimentation",
  "Linux administration",
  "Penetration testing fundamentals",
  "Security research & CTF learning",
];

export default function Certifications() {
  const others = certifications.filter((c) => c.id !== "sc-100");

  return (
    <section id="learning" className="section" aria-labelledby="learning-title">
      <div className="wrap">
        <SectionHead
          index="04"
          titleId="learning-title"
          kicker="Certifications & professional development"
          title="Examinations passed, learning in progress"
          epigraph="One result is recorded because it is real. Everything else is labelled as the work-in-progress it is."
        />

        <div className="cert-hero">
          <div className="score-panel" data-reveal>
            <p className="score-label">Microsoft SC-100 · examination result</p>
            <p className="score">
              870 <span>/ 1000</span>
            </p>
            <p className="mono" style={{ color: "var(--cyan)" }}>
              Passed — Microsoft Cybersecurity Architect
            </p>

            <div style={{ marginTop: 22 }}>
              <div className="d-side-row">
                <span>Examination</span>
                <b>SC-100</b>
              </div>
              <div className="d-side-row">
                <span>Result</span>
                <b>870 / 1000 — Passed</b>
              </div>
              <div className="d-side-row">
                <span>Credential</span>
                <b>Not yet issued</b>
              </div>
              <div className="d-side-row">
                <span>Displayed as</span>
                <b>Examination result</b>
              </div>
            </div>
          </div>

          <div className="panel" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            <div className="datasheet-head">
              <span className="mono">Verification note</span>
              <span className="mono-sm">Ref · CERT-01</span>
            </div>
            <div style={{ padding: "20px 20px 24px" }}>
              <p>
                The SC-100 examination result above is recorded as passed at 870 out of 1000. The
                official Microsoft certification credential has not been issued or verified yet, so
                this portfolio deliberately shows the examination result rather than a credential
                badge, certificate ID or digital badge.
              </p>
              <p style={{ marginTop: 14 }}>
                Once the credential is issued, the verified certificate details and any credential
                URL will be added here. No other certification, award or badge is claimed on this
                site.
              </p>
              <p className="d-note d-note--warn" style={{ marginTop: 18 }}>
                Additional certificates will only be listed after their issuing documents have been
                verified.
              </p>
            </div>
          </div>
        </div>

        <div className="cert-grid">
          {others.map((cert, i) => (
            <article
              className={`cert-card state-${cert.state}`}
              key={cert.id}
              data-reveal
              style={{ "--i": i % 4 } as React.CSSProperties}
            >
              <span className={`status status--${cert.state === "passed" ? "cyan" : cert.state === "planned" ? "indigo" : "muted"}`}>
                {cert.state === "placeholder" ? "Placeholder" : cert.state === "planned" ? "In progress" : "Passed"}
              </span>
              <h3>{cert.title}</h3>
              <p className="cert-issuer">{cert.issuer}</p>
              <p className="cert-meta">{cert.meta}</p>
              <p className="cert-note">{cert.note}</p>
            </article>
          ))}
        </div>

        <div className="learn-panel" data-reveal>
          <div className="sg-head" style={{ borderBottom: "1px solid var(--line)", margin: 0, paddingBottom: 16 }}>
            <span className="sg-ico" aria-hidden="true">
              <BookOpen size={16} />
            </span>
            <h3 className="sg-title">Professional development</h3>
            <span className="sg-count">06 tracks</span>
          </div>

          <ul className="learn-list">
            {development.map((item) => (
              <li className="learn-item" key={item}>
                {item === "Cybersecurity practical labs" ? (
                  <Terminal size={15} aria-hidden="true" />
                ) : (
                  <Check size={15} aria-hidden="true" />
                )}
                {item}
              </li>
            ))}
          </ul>

          <p className="cert-note" style={{ marginTop: 18 }}>
            Self-directed and lab-based learning. No course completion certificates are claimed for
            these tracks unless a verified document exists.
          </p>
        </div>
      </div>
    </section>
  );
}
