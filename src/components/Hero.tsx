import { useState } from "react";
import {
  Activity,
  ArrowRight,
  Cloud,
  Code2,
  Database,
  FileText,
  Network,
  Rocket,
  Server,
  ShieldCheck,
  Terminal,
  X,
} from "lucide-react";
import {
  FaDiscord,
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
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
    id: "linkedin",
    label: "LinkedIn",
    Icon: FaLinkedinIn,
    href: "https://www.linkedin.com/in/fahamfahim",
  },
  { id: "github", label: "GitHub", Icon: FaGithub, href: "https://github.com/fahamfhm" },
  { id: "discord", label: "Discord", Icon: FaDiscord, handle: "faham_fhm" },
  {
    id: "instagram",
    label: "Instagram",
    Icon: FaInstagram,
    href: "https://www.instagram.com/faham_fhm/",
  },
  {
    id: "facebook",
    label: "Facebook",
    Icon: FaFacebookF,
    href: "https://web.facebook.com/fhm.faham",
  },
];

const heroSpecialties = [
  { label: "Cybersecurity", Icon: ShieldCheck },
  { label: "Threat Monitoring", Icon: Activity },
  { label: "IT Infrastructure", Icon: Server },
  { label: "Product Builder", Icon: Rocket },
];

const heroTechIcons = [
  { id: "shield", Icon: ShieldCheck },
  { id: "activity", Icon: Activity },
  { id: "network", Icon: Network },
  { id: "server", Icon: Server },
  { id: "cloud", Icon: Cloud },
  { id: "database", Icon: Database },
  { id: "terminal", Icon: Terminal },
  { id: "code", Icon: Code2 },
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
            <p className="hero-kicker">
              <span aria-hidden="true" />
              Open to Opportunities
            </p>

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
              Hello, I’m <span>{profile.name}</span>.
            </p>

            <p className="hero-intro">
              I'm a Network Technology undergraduate with a strong interest in cybersecurity and
              software engineering. I work on developing software applications, exploring security
              vulnerabilities, and building practical solutions that solve real-world problems.
            </p>

            <ul className="hero-specialties" aria-label="Specializations">
              {heroSpecialties.map(({ label, Icon }) => (
                <li className="hero-specialty" key={label}>
                  <Icon size={15} aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>

          </div>

          <aside className="hero-side" aria-label="Digital globe illustration">
            <div className="hero-visual" aria-hidden="true">
              <svg className="hero-globe-svg" viewBox="0 0 640 560" fill="none">
                <defs>
                  <radialGradient id="globe-surface" cx="40%" cy="34%" r="70%">
                    <stop offset="0%" stopColor="#124e82" stopOpacity=".95" />
                    <stop offset="65%" stopColor="#071b38" stopOpacity=".94" />
                    <stop offset="100%" stopColor="#050b1b" stopOpacity=".98" />
                  </radialGradient>
                  <clipPath id="globe-clip">
                    <circle cx="320" cy="252" r="158" />
                  </clipPath>
                  <filter id="globe-glow" x="-60%" y="-60%" width="220%" height="220%">
                    <feGaussianBlur stdDeviation="9" />
                  </filter>
                </defs>

                <ellipse className="hero-globe-orbit" cx="320" cy="252" rx="246" ry="80" />
                <ellipse
                  className="hero-globe-orbit hero-globe-orbit--tilted"
                  cx="320"
                  cy="252"
                  rx="246"
                  ry="80"
                />
                <circle className="hero-globe-halo" cx="320" cy="252" r="171" filter="url(#globe-glow)" />
                <circle className="hero-globe-edge" cx="320" cy="252" r="161" />
                <circle cx="320" cy="252" r="158" fill="url(#globe-surface)" />

                <g className="hero-globe-rotation" clipPath="url(#globe-clip)">
                  <ellipse className="hero-globe-grid" cx="320" cy="252" rx="104" ry="158" />
                  <ellipse className="hero-globe-grid" cx="320" cy="252" rx="48" ry="158" />
                  <ellipse className="hero-globe-grid" cx="320" cy="252" rx="158" ry="56" />
                  <ellipse className="hero-globe-grid" cx="320" cy="252" rx="158" ry="108" />
                  <path
                    className="hero-globe-continent"
                    d="m209 176 18-21 34 8 15 18-15 18-24-4-9 19-25-8-10-19 16-11Zm91 22 17-17 33 4 20 17-10 18-24-4-11 20-21-9-18-12 14-17Zm19 47 24 4 15 23-10 35-20 27-16-16-3-31-16-22 8-18 18-2Zm86-60 24-9 24 15-2 22-26 8-17-12 1-24Z"
                  />
                  <path className="hero-globe-network" d="m216 169 44 14 66 13 61 33 45 45m-174-91-25 51 43 23 37-18 35 38 49-3m-121-17-10 44 34 29 44-28 37-45" />
                  <g className="hero-globe-nodes">
                    <circle cx="216" cy="169" r="4" />
                    <circle cx="260" cy="183" r="4" />
                    <circle cx="326" cy="196" r="4" />
                    <circle cx="387" cy="229" r="4" />
                    <circle cx="432" cy="274" r="4" />
                    <circle cx="235" cy="220" r="4" />
                    <circle cx="278" cy="243" r="4" />
                    <circle cx="315" cy="225" r="4" />
                    <circle cx="350" cy="263" r="4" />
                    <circle cx="399" cy="260" r="4" />
                    <circle cx="268" cy="307" r="4" />
                    <circle cx="302" cy="336" r="4" />
                    <circle cx="346" cy="308" r="4" />
                  </g>
                </g>

                <circle className="hero-globe-orbit-point" cx="77" cy="252" r="5" />
                <circle className="hero-globe-orbit-point hero-globe-orbit-point--violet" cx="563" cy="252" r="5" />
                <circle className="hero-globe-orbit-point" cx="438" cy="53" r="4" />
                <circle className="hero-globe-orbit-point hero-globe-orbit-point--violet" cx="198" cy="455" r="4" />
              </svg>

              <div className="hero-tech-icons">
                {heroTechIcons.map(({ id, Icon }) => (
                  <span className={`hero-tech-icon hero-tech-icon--${id}`} key={id}>
                    <Icon size={20} strokeWidth={1.7} />
                  </span>
                ))}
              </div>
              <p className="hero-identity">
                DREAM<span>.</span> DEVELOP<span>.</span> SECURE.
              </p>
            </div>

          </aside>

          <div className="hero-controls">
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">
                Explore My Projects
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

            <div className="hero-social-group">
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
            </div>
          </div>

          {cvNote ? (
            <p className="cv-note hero-cv-note" role="status">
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
      </div>
    </section>
  );
}
