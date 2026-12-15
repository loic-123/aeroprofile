import { Languages } from "lucide-react";
import { useTranslation } from "react-i18next";
import { isPlainLeftClick } from "./lang";
import type { Lang } from "./pathLang";

interface Props {
  /** The language on screen. */
  current: Lang;
  /** Address of this same page in the other language. */
  href: string;
  onNavigate: () => void;
}

/**
 * Language switch of the portfolio. Each language has its own address, so it
 * is a real link (search engines follow it), drawn like the CdA app's
 * LanguageToggle button.
 */
export function PortfolioLanguageLink({ current, href, onNavigate }: Props) {
  const { t } = useTranslation();
  const next: Lang = current === "fr" ? "en" : "fr";
  return (
    <a
      href={href}
      hrefLang={next}
      onClick={(e) => {
        if (!isPlainLeftClick(e)) return;
        e.preventDefault();
        onNavigate();
      }}
      aria-label={current === "fr" ? "FR, passer en anglais" : "EN, switch to French"}
      title={t(`language.${next}`)}
      className="p-2 rounded text-muted hover:text-text hover:bg-border/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider"
    >
      <Languages size={14} aria-hidden />
      {current}
    </a>
  );
}
