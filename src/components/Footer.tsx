import { contact, nav } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-intro">
            <p className="footer-name">Faham Fahim</p>
            <p className="epigraph footer-tagline">
              Securing Technology. Engineering Solutions. Building the Future.
            </p>
            <p className="mono-sm footer-positioning">
              Cybersecurity enthusiast · Network technology undergraduate · Software engineer ·
              Technology entrepreneur
            </p>
          </div>

          <div className="footer-column">
            <h4>Sections</h4>
            <nav className="footer-section-nav" aria-label="Footer sections">
              {nav.slice(1).map((item) => (
                <a className="footer-link" href={`#${item.id}`} key={item.id}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-column footer-presence">
            <h4>Presence</h4>
            {contact.channels
              .filter((channel) => channel.id !== "location")
              .map((channel) => (
                <a
                  className="footer-link"
                  href={channel.href ?? undefined}
                  key={channel.id}
                  target={channel.id === "email" ? undefined : "_blank"}
                  rel={channel.id === "email" ? undefined : "noreferrer noopener"}
                >
                  {channel.label} — {channel.value}
                </a>
              ))}
            <a
              className="footer-link"
              href="https://flowsuite.cc"
              target="_blank"
              rel="noreferrer noopener"
            >
              flowsuite.cc ↗
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Faham Fahim · Sri Lanka</span>
          <span>React · TypeScript · Vite · plain CSS · lucide icons</span>
          <span>SC-100 · 870/1000 passed</span>
        </div>
      </div>
    </footer>
  );
}
