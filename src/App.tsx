import { useCallback, useEffect, useState } from "react";
import { useAuthSession } from "./hooks/useAuthSession";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import { defaultLanguage, type Language } from "./i18n";

const languageStorageKey = "plectrum-language";

function getCurrentPath() {
  return window.location.pathname || "/";
}

function getInitialLanguage(): Language {
  const savedLanguage = window.localStorage.getItem(languageStorageKey);
  return savedLanguage === "en" || savedLanguage === "pt-BR"
    ? savedLanguage
    : defaultLanguage;
}

export default function App() {
  const [path, setPath] = useState(getCurrentPath);
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);
  const auth = useAuthSession();

  useEffect(() => {
    function handlePopState() {
      setPath(getCurrentPath());
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const setLanguage = useCallback((nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    window.localStorage.setItem(languageStorageKey, nextLanguage);
  }, []);

  const navigate = useCallback((nextPath: string) => {
    window.history.pushState(null, "", nextPath);
    setPath(nextPath);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  if (path === "/login") {
    return (
      <LoginPage
        auth={auth}
        language={language}
        onLanguageChange={setLanguage}
        onNavigate={navigate}
      />
    );
  }

  return (
    <HomePage
      auth={auth}
      language={language}
      onLanguageChange={setLanguage}
      onNavigate={navigate}
    />
  );
}