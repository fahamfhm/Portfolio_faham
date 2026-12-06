import { useState } from "react";
import { ArrowRight, FileText, X } from "lucide-react";
import {
  FaDiscord,
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa6";
import type { IconType } from "react-icons";
import heroPanel from "@/assets/images/hero-panel.jpg";
import NetworkBackground from "@/components/NetworkBackground";
import { profile } from "@/data/site";

type SocialProfile = {
  id: string;
  label: string;
  Icon: IconType;
  href?: string;
  handle?: string;
};

const socialProfiles: SocialProfile[] = [
  {
    id: "facebook",
    label: "Facebook",
    Icon: FaFacebookF,
    href: "https://web.facebook.com/fhm.faham",
  },
  {
    id: "instagram",
    label: "Instagram",
    Icon: FaInstagram,
    href: "https://www.instagram.com/faham_fhm/",
  },
  { id: "github", label: "GitHub", Icon: FaGithub, href: "https://github.com/fahamfhm" },
  {
    id: "linkedin",
    label: "LinkedIn",
    Icon: FaLinkedinIn,
    href: "https://www.linkedin.com/in/fahamfahim",
  },
  { id: "discord", label: "Discord", Icon: FaDiscord, handle: "faham_fhm" },
  { id: "whatsapp", label: "WhatsApp", Icon: FaWhatsapp, href: "https://wa.me/94771692525" },
];

export default function Hero() {
  const [cvNote, setCvNote] = useState(false);
  const [socialStatus, setSocialStatus] = useState("");
  const taglineLines = profile.tagline.match(/[^.]+\.?/g)?.map((line) => line.trim()) ?? [
    profile.tagline,
  ];

  const copyDiscord = async () => {
    if (!navigator.clipboard?.writeText) {
      setSocialStatus("Clipboard unavailable — Discord username: faham_fhm");
      return;
    }

    try {
      await navigator.clipboard.writeText("faham_fhm");
      setSocialStatus("Discord username copied: faham_fhm");
    } catch (error) {
      console.error("Unable to copy the Discord username.", error);
      setSocialStatus("Could not copy automatically — Discord username: faham_fhm");
    }
  };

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
              {taglineLines.map((line, index) => (
                <span
                  className={`hero-title-line${index === 1 ? " is-outline" : ""}`}
                  key={line}
                >
                  {line}
                </span>
              ))}
            </h1>

            <p className="hero-greeting">
              Hello, I’m <span>{profile.name}</span>
            </p>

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

          <aside className="hero-side" aria-label="Profile and social links">
            <div className="hero-terminal">
              <div className="hero-terminal-bar">
                <div className="hero-terminal-lights" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="hero-terminal-title">faham@portfolio: ~</span>
                <span className="hero-terminal-live">
                  <span aria-hidden="true" />
                  PROFILE
                </span>
              </div>

              <div className="hero-terminal-body">
                <p className="hero-terminal-command">
                  <span aria-hidden="true">$</span> whoami
                </p>
                <p className="hero-terminal-name">{profile.name}</p>

                <p className="hero-terminal-command">
                  <span aria-hidden="true">$</span>{" "}
                  <span className="hero-terminal-typing">cat profile.txt</span>
                </p>
                <dl className="hero-terminal-data">
                  <div>
                    <dt>focus</dt>
                    <dd>{profile.positioning[0]}</dd>
                  </div>
                  <div>
                    <dt>study</dt>
                    <dd>{profile.positioning[1]}</dd>
                  </div>
                  <div>
                    <dt>location</dt>
                    <dd>{profile.location}</dd>
                  </div>
                </dl>
              </div>
            </div>

            <nav className="hero-socials" aria-label="Social profiles">
              {socialProfiles.map(({ id, label, Icon, href, handle }) =>
                href ? (
                  <a
                    className={`hero-social-link hero-social-link--${id}`}
                    href={href}
                    key={id}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${label} profile in a new tab`}
                    title={label}
                  >
                    <Icon size={19} aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    className={`hero-social-link hero-social-link--${id}`}
                    type="button"
                    key={id}
                    onClick={copyDiscord}
                    aria-label={`Copy Discord username ${handle}`}
                    title={`Copy Discord username: ${handle}`}
                  >
                    <Icon size={19} aria-hidden="true" />
                  </button>
                ),
              )}
            </nav>
            <p className="hero-social-status" role="status" aria-live="polite">
              {socialStatus}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
