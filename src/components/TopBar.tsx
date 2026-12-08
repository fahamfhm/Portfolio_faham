import { Menu } from "lucide-react";
import { nav } from "@/data/site";

interface TopBarProps {
  active: string;
  stuck: boolean;
  menuOpen: boolean;
  onOpenMenu: () => void;
}

const primaryOrder = ["home", "projects", "skills", "work-credentials", "about"];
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

        <a className="topbar-cta" href="#contact">
          Contact
        </a>

        <span className="topbar-status">
          <i className="led" aria-hidden="true" />
          SC-100 · Passed 870/1000
        </span>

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
