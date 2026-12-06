import { useState } from "react";
import { ArrowRight, FileText, Mail, X } from "lucide-react";
import heroPanel from "@/assets/images/hero-panel.jpg";
import { profile, statusStrip } from "@/data/site";

export default function Hero() {
  const [cvNote, setCvNote] = useState(false);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <img src={heroPanel} alt="" />
      </div>

      <div className="wrap hero-inner">
        <p className="hero-meta">
          <span className="dot" aria-hidden="true" />
          Portfolio / 2026
          <span aria-hidden="true">·</span>
          Sri Lanka
          <span aria-hidden="true">·</span>
          § 00 — Index
        </p>

        <div className="hero-lower">
          <div className="hero-copy">
            <h1 className="hero-title" id="hero-title">
              <span className="title-line">
                <span className="word">FAHAM</span>
              </span>
              <span className="title-line">
                <span className="word">
                  FAH<span className="thin">IM</span>
                </span>
              </span>
            </h1>

            <p className="hero-tag">“{profile.tagline}”</p>
            <p className="hero-intro">{profile.intro}</p>

            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">
                Explore my work
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a className="btn" href="#contact">
                <Mail size={15} aria-hidden="true" />
                Contact me
              </a>
              <button
                type="button"
                className="btn btn-quiet"
                aria-disabled="true"
                aria-expanded={cvNote}
                onClick={() => setCvNote((v) => !v)}
              >
                <FileText size={15} aria-hidden="true" />
                Download CV
              </button>
            </div>

            {cvNote ? (
              <p className="cv-note" role="status">
                No CV file is attached to this build yet — the download would fail. Add{" "}
                <strong>public/documents/Faham-Fahim-CV.pdf</strong> and this button becomes a real
                download.{" "}
                <button
                  type="button"
                  className="pc-open"
                  onClick={() => setCvNote(false)}
                  style={{ color: "var(--cyan)" }}
                >
                  Dismiss <X size={12} aria-hidden="true" />
                </button>
              </p>
            ) : null}
          </div>

          <div className="hero-side">
            <div
              className="plate"
              role="img"
              aria-label="Placeholder for a professional portrait photograph of Faham Fahim"
            >
              <span className="plate-corner tl" aria-hidden="true" />
              <span className="plate-corner br" aria-hidden="true" />
              <span className="plate-mark" aria-hidden="true">
                FF
              </span>
              <span className="plate-label">
                <span>Portrait — photograph to be supplied</span>
                <span>Plate 01</span>
              </span>
            </div>

            <div className="status-strip" aria-label="Current status">
              {statusStrip.map((row) => (
                <div className="status-row" key={row.label}>
                  <i
                    className={`led${row.led === "cyan" ? "" : ` led--${row.led}`}`}
                    aria-hidden="true"
                  />
                  <span className="k">{row.label}</span>
                  <span className="v">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
