import { nav } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <p className="footer-name">Faham Fahim</p>
            <p className="epigraph" style={{ marginTop: 12 }}>
              Securing Technology. Engineering Solutions. Building the Future.
            </p>
            <p className="mono-sm" style={{ marginTop: 18 }}>
              Cybersecurity enthusiast · Network technology undergraduate · Software engineer ·
              Technology entrepreneur
            </p>
          </div>

          <div>
            <h4>Sections</h4>
            <nav aria-label="Footer sections">
              {nav.slice(1).map((item) => (
                <a className="footer-link" href={`#${item.id}`} key={item.id}>
                  {item.index} — {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h4>Presence</h4>
            <span className="footer-link" style={{ cursor: "default" }}>
              Email — to be provided
            </span>
            <span className="footer-link" style={{ cursor: "default" }}>
              LinkedIn — to be provided
            </span>
            <span className="footer-link" style={{ cursor: "default" }}>
              GitHub — to be provided
            </span>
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
