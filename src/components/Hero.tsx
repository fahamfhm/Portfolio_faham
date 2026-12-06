import { useEffect, useState } from "react";
import { ArrowRight, FileText, X } from "lucide-react";
import heroPanel from "@/assets/images/hero-panel.jpg";
import NetworkBackground from "@/components/NetworkBackground";
import { profile, statusStrip } from "@/data/site";

export default function Hero() {
  const [cvNote, setCvNote] = useState(false);
  const terminalOutput = [
    `Name: ${profile.name}`,
    `Profile: ${profile.positioning[0]}`,
    `Study: ${profile.positioning[1]}`,
    `Role: ${profile.positioning[2]}`,
    `Location: ${profile.location}`,
  ].join("\n");
  const [typedOutput, setTypedOutput] = useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTypedOutput(terminalOutput);
      return;
    }

    let position = 0;
    const timer = window.setInterval(() => {
      position += 1;
      setTypedOutput(terminalOutput.slice(0, position));
      if (position >= terminalOutput.length) window.clearInterval(timer);
    }, 22);

    return () => window.clearInterval(timer);
  }, [terminalOutput]);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <img src={heroPanel} alt="" />
      </div>

      <NetworkBackground />

      <div className="wrap hero-inner">
        <div className="hero-lower">
          <div className="hero-copy">
            <h1 className="hero-title" id="hero-title">
              <span className="title-line">
                <span className="word">
                  FAH<span className="thin">A</span>M
                </span>
              </span>
              <span className="title-line">
                <span className="word">
                  FAH<span className="thin">I</span>M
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
            <div className="terminal" role="group" aria-label="Profile terminal">
              <div className="terminal-bar" aria-hidden="true">
                <span className="terminal-lights">
                  <i />
                  <i />
                  <i />
                </span>
                <span>faham@portfolio: ~</span>
                <span className="terminal-tag">PROFILE</span>
              </div>

              <div className="terminal-body">
                <p className="terminal-command">
                  <span>faham@portfolio:~$</span> whoami --details
                </p>
                <pre className="terminal-output" aria-hidden="true">
                  {typedOutput}
                  <i className="terminal-cursor" />
                </pre>
                <pre className="visually-hidden">{terminalOutput}</pre>
              </div>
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
