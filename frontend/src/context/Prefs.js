import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { T } from "@/lib/i18n";

const Ctx = createContext(null);

export const PrefsProvider = ({ children }) => {
  const [lang, setLang] = useState(() => localStorage.getItem("dh-lang") || "en");
  const [theme, setTheme] = useState(() => localStorage.getItem("dh-theme") || "light");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("dh-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("dh-lang", lang);
  }, [lang]);

  const t = useCallback((k) => T[lang]?.[k] ?? T.en[k] ?? k, [lang]);
  const toggleTheme = () => setTheme((p) => (p === "dark" ? "light" : "dark"));

  return <Ctx.Provider value={{ lang, setLang, theme, toggleTheme, t }}>{children}</Ctx.Provider>;
};

export const usePrefs = () => useContext(Ctx);
