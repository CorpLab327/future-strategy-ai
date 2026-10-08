import { useLanguage } from "@/contexts/LanguageContext";

/** Returns a picker: t("English", "繁體中文") → string for the active language. */
export const useT = () => {
  const { language } = useLanguage();
  return <T,>(en: T, zh: T): T => (language === "zh-HK" ? zh : en);
};
