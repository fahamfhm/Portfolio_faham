import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { nav } from "@/data/site";

interface MobileMenuProps {
  active: string;
  onClose: () => void;
}

export default function MobileMenu({ active, onClose }: MobileMenuProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="menu-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      id="site-menu"
    >
      <div className="menu-top">
        <span className="mono">
          Index — {String(nav.length - 1).padStart(2, "0")} sections
        </span>
        <button type="button" className="detail-close" onClick={onClose} ref={closeRef}>
          Close
          <X size={14} aria-hidden="true" />
        </button>
      </div>

      <nav className="menu-list" aria-label="Sections">
        {nav.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`menu-item${active === item.id ? " is-active" : ""}`}
            onClick={onClose}
          >
            <span className="idx">{item.index}</span>
            <span className="lbl">{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="menu-foot">
        <span className="mono-sm">Sri Lanka · Open to cybersecurity work</span>
        <span className="mono-sm">SC-100 · 870/1000 passed</span>
      </div>
    </div>
  );
}
