import { Mail, Menu } from "lucide-react";
import { nav } from "@/data/site";

interface TopBarProps {
  active: string;
  stuck: boolean;
  menuOpen: boolean;
  onOpenMenu: () => void;
}

const primaryOrder = ["home", "about", "projects"];
const primary = primaryOrder.flatMap((id) => nav.filter((item) => item.id === id));

export default function TopBar({ active, stuck, menuOpen, onOpenMenu }: TopBarProps) {
  return (
    <header className={`topbar${stuck ? " is-stuck" : ""}`}>
      <div className="topbar-inner">
        <a className="topbar-id" href="#home">
          Faham Fahim
        </a>

        <nav className="topbar-links" aria-label="Primary">
          {primary.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`topbar-link${active === item.id ? " is-active" : ""}`}
              aria-current={active === item.id ? "true" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          className="topbar-cta"
          href="#contact"
          aria-current={active === "contact" ? "true" : undefined}
        >
          Contact
          <Mail size={14} aria-hidden="true" />
        </a>

        <button
          type="button"
          className="menu-btn"
          onClick={onOpenMenu}
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
        >
          Menu
          <Menu size={15} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
