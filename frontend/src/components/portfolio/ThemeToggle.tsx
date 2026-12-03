import { Moon, Sun } from "lucide-react";
import { useLang } from "./lang";
import { toggleColorScheme, useColorScheme } from "./theme";

/**
 * Header button that switches the portfolio between its light and dark
 * palettes. The icon shows the scheme on screen, the accessible name says
 * what pressing the button does.
 */
export function ThemeToggle() {
  const { pick } = useLang();
  const scheme = useColorScheme();
  const label =
    scheme === "dark"
      ? pick({ fr: "Passer au thème clair", en: "Switch to light theme" })
      : pick({ fr: "Passer au thème sombre", en: "Switch to dark theme" });
  const Icon = scheme === "dark" ? Moon : Sun;
  return (
    <button
      type="button"
      onClick={toggleColorScheme}
      aria-label={label}
      title={label}
      className="p-2 rounded text-muted hover:text-text hover:bg-panel transition-colors"
    >
      <Icon size={16} aria-hidden />
    </button>
  );
}
