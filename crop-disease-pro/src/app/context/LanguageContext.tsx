"use client";

import { createContext, useContext, useMemo, useState, ReactNode } from "react";
import translations from "../translation";

type Lang = "en" | "ur";

type LangContextType = {
  lang: Lang;
  toggleLang: () => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LangContextType | null>(null);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>("en");

  const toggleLang = () => setLang((prev) => (prev === "en" ? "ur" : "en"));

  const t = (key: string) => translations[lang][key] || key;

  const value = useMemo(() => ({ lang, toggleLang, t }), [lang]);

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
};

// ✅ consistent export
export const useLang = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be inside LanguageProvider");
  return ctx;
};
