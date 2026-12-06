import type { NavItem } from "@/data/site";

interface RailProps {
  items: NavItem[];
  active: string;
}

export default function Rail({ items, active }: RailProps) {
  return (
    <aside className="rail" aria-label="Section index">
      <nav className="rail-nav" aria-label="Page sections">
        {items.map((item) => {
          const on = active === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`rail-item${on ? " is-active" : ""}`}
              aria-current={on ? "true" : undefined}
              aria-label={`${item.index} ${item.label}`}
            >
              <span className="rail-index" aria-hidden="true">
                {item.index}
              </span>
              <span className="rail-marker" aria-hidden="true" />
              <em className="rail-tip">{item.label}</em>
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
