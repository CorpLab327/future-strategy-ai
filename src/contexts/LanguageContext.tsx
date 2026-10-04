import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";

export type Language = "en" | "zh-HK";
interface LanguageContextValue { language: Language; toggleLanguage: () => void; }
const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(() =>
    window.localStorage.getItem("corporate-lab-language") === "zh-HK" ? "zh-HK" : "en",
  );
  useEffect(() => {
    document.documentElement.lang = language === "zh-HK" ? "zh-Hant-HK" : "en";
    window.localStorage.setItem("corporate-lab-language", language);
  }, [language]);
  const value = useMemo(() => ({ language, toggleLanguage: () => setLanguage((current) => current === "en" ? "zh-HK" : "en") }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
};