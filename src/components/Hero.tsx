import { useEffect, useState } from "react";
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

type TerminalSegment = {
  kind: "command" | "name" | "label" | "value";
  text: string;
};

const terminalFields = [
  { label: "focus", value: profile.positioning[0] },
  { label: "study", value: profile.positioning[1] },
  { label: "location", value: profile.location },
];

const terminalSegments: TerminalSegment[] = [
  { kind: "command", text: "whoami" },
  { kind: "name", text: profile.name },
  { kind: "command", text: "cat profile.txt" },
  ...terminalFields.flatMap(({ label, value }) => [
    { kind: "label" as const, text: label },
    { kind: "value" as const, text: value },
  ]),
];

export default function Hero() {
  const [cvNote, setCvNote] = useState(false);
  const [socialStatus, setSocialStatus] = useState("");
  const [typedTerminal, setTypedTerminal] = useState(() => terminalSegments.map(() => ""));
  const [activeTerminalSegment, setActiveTerminalSegment] = useState(0);
  const taglineLines = profile.tagline.match(/[^.]+\.?/g)?.map((line) => line.trim()) ?? [
    profile.tagline,
  ];

  useEffect(() => {
    const fullTranscript = terminalSegments.map(({ text }) => text);
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (motionPreference.matches) {
      setTypedTerminal(fullTranscript);
      setActiveTerminalSegment(-1);
      return;
    }

    let segmentIndex = 0;
    let characterIndex = 0;
    let timerId = 0;
    let cancelled = false;

    let typeNextCharacter = () => {};
    const erasePreviousCharacter = () => {
      if (cancelled) return;

      const segment = terminalSegments[segmentIndex];
      if (characterIndex > 0) {
        characterIndex -= 1;
        const currentSegmentIndex = segmentIndex;
        const visibleText = segment.text.slice(0, characterIndex);
        setTypedTerminal((current) => {
          const next = [...current];
          next[currentSegmentIndex] = visibleText;
          return next;
        });
        timerId = window.setTimeout(erasePreviousCharacter, 18);
        return;
      }

      segmentIndex -= 1;
      if (segmentIndex < 0) {
        segmentIndex = 0;
        characterIndex = 0;
        setActiveTerminalSegment(0);
        timerId = window.setTimeout(typeNextCharacter, 700);
        return;
      }

      characterIndex = terminalSegments[segmentIndex].text.length;
      setActiveTerminalSegment(segmentIndex);
      timerId = window.setTimeout(erasePreviousCharacter, 60);
    };

    typeNextCharacter = () => {
      if (cancelled) return;

      if (segmentIndex >= terminalSegments.length) {
        const lastSegmentIndex = terminalSegments.length - 1;
        setActiveTerminalSegment(-1);
        segmentIndex = lastSegmentIndex;
        characterIndex = terminalSegments[lastSegmentIndex].text.length;
        timerId = window.setTimeout(() => {
          if (cancelled) return;
          setActiveTerminalSegment(lastSegmentIndex);
          erasePreviousCharacter();
        }, 1800);
        return;
      }

      const segment = terminalSegments[segmentIndex];
      if (characterIndex < segment.text.length) {
        characterIndex += 1;
        const currentSegmentIndex = segmentIndex;
        const visibleText = segment.text.slice(0, characterIndex);
        setTypedTerminal((current) => {
          const next = [...current];
          next[currentSegmentIndex] = visibleText;
          return next;
        });
        timerId = window.setTimeout(typeNextCharacter, 34);
        return;
      }

      segmentIndex += 1;
      characterIndex = 0;
      if (segmentIndex < terminalSegments.length) {
        setActiveTerminalSegment(segmentIndex);
      }
      const pause = terminalSegments[segmentIndex - 1].kind === "command" ? 280 : 120;
      timerId = window.setTimeout(typeNextCharacter, pause);
    };

    const finishImmediately = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      cancelled = true;
      window.clearTimeout(timerId);
      setTypedTerminal(fullTranscript);
      setActiveTerminalSegment(-1);
    };

    motionPreference.addEventListener("change", finishImmediately);
    timerId = window.setTimeout(typeNextCharacter, 1600);

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
      motionPreference.removeEventListener("change", finishImmediately);
    };
  }, []);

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
            <div className="hero-terminal" role="group" aria-label="Profile terminal">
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

              <div className="hero-terminal-body" aria-hidden="true">
                <p className="hero-terminal-command">
                  <span>$</span>{" "}
                  <span className={activeTerminalSegment === 0 ? "hero-terminal-cursor" : ""}>
                    {typedTerminal[0]}
                  </span>
                </p>
                {typedTerminal[1] || activeTerminalSegment === 1 ? (
                  <p className="hero-terminal-name">
                    <span className={activeTerminalSegment === 1 ? "hero-terminal-cursor" : ""}>
                      {typedTerminal[1]}
                    </span>
                  </p>
                ) : null}

                {typedTerminal[2] || activeTerminalSegment === 2 ? (
                  <p className="hero-terminal-command">
                    <span>$</span>{" "}
                    <span className={activeTerminalSegment === 2 ? "hero-terminal-cursor" : ""}>
                      {typedTerminal[2]}
                    </span>
                  </p>
                ) : null}

                {terminalFields.some((_, index) => {
                  const labelIndex = 3 + index * 2;
                  return (
                    typedTerminal[labelIndex] ||
                    typedTerminal[labelIndex + 1] ||
                    activeTerminalSegment >= labelIndex
                  );
                }) ? (
                  <dl className="hero-terminal-data">
                    {terminalFields.map(({ label }, index) => {
                      const labelIndex = 3 + index * 2;
                      const valueIndex = labelIndex + 1;
                      if (!typedTerminal[labelIndex] && activeTerminalSegment < labelIndex) {
                        return null;
                      }

                      return (
                        <div key={label}>
                          <dt>
                            <span
                              className={
                                activeTerminalSegment === labelIndex ? "hero-terminal-cursor" : ""
                              }
                            >
                              {typedTerminal[labelIndex]}
                            </span>
                          </dt>
                          <dd>
                            <span
                              className={
                                activeTerminalSegment === valueIndex
                                  ? "hero-terminal-cursor"
                                  : ""
                              }
                            >
                              {typedTerminal[valueIndex]}
                            </span>
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                ) : null}
              </div>
              <p className="visually-hidden">
                Terminal profile: {profile.name}. Focus: {profile.positioning[0]}. Study:{" "}
                {profile.positioning[1]}. Location: {profile.location}.
              </p>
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
