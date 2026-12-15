import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "./en.json";
import fr from "./fr.json";
import { langFromPath } from "../components/portfolio/pathLang";

// The portfolio build reads the language from the address (/ or /en); only the
// CdA app detects it.
const IS_LANDING = import.meta.env.VITE_LANDING_MODE === "1";

export const SUPPORTED_LANGUAGES = ["en", "fr"] as const;
export type Language = (typeof SUPPORTED_LANGUAGES)[number];

if (!IS_LANDING) i18n.use(LanguageDetector);

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      fr: { translation: fr },
    },
    lng: IS_LANDING ? langFromPath() : undefined,
    fallbackLng: "en",
    supportedLngs: SUPPORTED_LANGUAGES as unknown as string[],
    detection: {
      // `?lang=en` (or `?lang=fr`) first, so a link can be shared in a
      // given language; then the visitor's last choice, then the browser.
      order: ["querystring", "localStorage", "navigator"],
      lookupQuerystring: "lang",
      caches: ["localStorage"],
      lookupLocalStorage: "aeroprofile_lang",
    },
    interpolation: {
      escapeValue: false,
    },
    returnNull: false,
  });

export default i18n;
