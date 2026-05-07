import AuthForm from "../components/AuthForm";
import type { AuthSessionState } from "../hooks/useAuthSession";
import logoUrl from "../assets/plectrum-logo.png";
import LanguageToggle from "../components/LanguageToggle";
import { copy, type Language } from "../i18n";

interface LoginPageProps {
  auth: AuthSessionState;
  language: Language;
  onLanguageChange: (language: Language) => void;
  onNavigate: (path: string) => void;
}

export default function LoginPage({
  auth,
  language,
  onLanguageChange,
  onNavigate,
}: LoginPageProps) {
  const t = copy[language];

  if (auth.loading) {
    return (
      <main className="page-shell compact-shell">
        <section className="auth-card">
          <div className="auth-card-top">
            <img className="auth-logo" src={logoUrl} alt="Plectrum" />
            <LanguageToggle
              language={language}
              label={t.languageToggleLabel}
              onChange={onLanguageChange}
            />
          </div>
          <p className="eyebrow">Plectrum</p>
          <h2>{t.login.loadingTitle}</h2>
        </section>
      </main>
    );
  }

  if (auth.user) {
    return (
      <main className="page-shell compact-shell">
        <section className="auth-card">
          <div className="auth-card-top">
            <img className="auth-logo" src={logoUrl} alt="Plectrum" />
            <LanguageToggle
              language={language}
              label={t.languageToggleLabel}
              onChange={onLanguageChange}
            />
          </div>
          <p className="eyebrow">Plectrum</p>
          <h2>{t.login.alreadyInsideTitle}</h2>
          <p className="muted">{t.login.activeAccount} {auth.user.email}.</p>
          <button className="primary-action" type="button" onClick={() => onNavigate("/")}>
            {t.login.goToPlatform}
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell compact-shell">
      <section className="auth-card">
        <div className="auth-card-top">
          <button className="text-button" type="button" onClick={() => onNavigate("/")}>
            {t.login.back}
          </button>
          <LanguageToggle
            language={language}
            label={t.languageToggleLabel}
            onChange={onLanguageChange}
          />
        </div>
        <img className="auth-logo" src={logoUrl} alt="Plectrum" />
        <p className="eyebrow">Plectrum</p>
        <h2>{t.login.title}</h2>
        <p className="muted">{t.login.description}</p>
        <AuthForm language={language} onSuccess={() => onNavigate("/")} />
      </section>
    </main>
  );
}