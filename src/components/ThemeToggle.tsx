import { Moon, Sun } from "lucide-react";

export type Theme = "dark" | "light";

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
  backToTopVisible: boolean;
}

export default function ThemeToggle({
  theme,
  onToggle,
  backToTopVisible,
}: ThemeToggleProps) {
  const nextTheme = theme === "dark" ? "light" : "dark";
  const Icon = theme === "dark" ? Sun : Moon;

  return (
    <button
      type="button"
      className={`theme-toggle${backToTopVisible ? " is-above-top" : ""}`}
      onClick={onToggle}
      aria-label={`Switch to ${nextTheme} theme`}
      data-tooltip={nextTheme}
    >
      <Icon size={14} aria-hidden="true" />
    </button>
  );
}
