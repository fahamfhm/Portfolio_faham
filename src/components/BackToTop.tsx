import { ArrowUp } from "lucide-react";

interface BackToTopProps {
  visible: boolean;
}

export default function BackToTop({ visible }: BackToTopProps) {
  return (
    <button
      type="button"
      className={`to-top${visible ? " is-on" : ""}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      data-tooltip="Top"
      tabIndex={visible ? 0 : -1}
    >
      <ArrowUp size={14} aria-hidden="true" />
    </button>
  );
}
