import type { NavItem } from "@/data/site";

interface RailProps {
  items: NavItem[];
  active: string;
  progress: number;
}

export default function Rail({ items, active, progress }: RailProps) {
  const pct = Math.round(progress * 100);
  return (
    <aside className="rail" aria-label="Section index">
      <a className="rail-mark" href="#home" aria-label="Faham Fahim — back to top">
        FF
      </a>

      <nav className="rail-nav" aria-label="Page sections">
        {items.map((item) => {
          const on = active === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`rail-item${on ? " is-active" : ""}`}
              aria-current={on ? "true" : undefined}
            >
              <span>{item.index}</span>
              <em className="rail-tip">{item.label}</em>
            </a>
          );
        })}
      </nav>

      <div className="rail-foot">
        <span className="rail-label">LK · 2026</span>
        <span className="rail-progress" aria-hidden="true">
          <i style={{ height: `${pct}%` }} />
        </span>
        <span className="rail-pct">{pct}%</span>
      </div>
    </aside>
  );
}
