import React from "react";
import { translations } from "./i18n";

const AppContext = React.createContext();

function getInitialLang() {
  const saved = localStorage.getItem("portfolio-lang");
  if (saved === "en" || saved === "es") return saved;
  return navigator.language?.toLowerCase().startsWith("es") ? "es" : "en";
}

const AppProvider = function ({ children }) {
  const [theme, setTheme] = React.useState("light");
  const [lang, setLang] = React.useState(getInitialLang);
  const [isExpanded, setExpanded] = React.useState(false);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  const setLanguage = (nextLang) => {
    setLang(nextLang);
    localStorage.setItem("portfolio-lang", nextLang);
    document.documentElement.lang = nextLang;
  };

  const toggleLang = () => setLanguage(lang === "en" ? "es" : "en");

  const toggleExpanded = () => setExpanded((prevState) => !prevState);

  const closeExpanded = function () {
    setTimeout(function () {
      setExpanded(false);
    }, 250);
  };

  React.useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = translations[lang] || translations.en;

  return (
    <AppContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        lang,
        setLanguage,
        toggleLang,
        t,
        isExpanded,
        toggleExpanded,
        closeExpanded,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => React.useContext(AppContext);

export { AppContext, AppProvider };
