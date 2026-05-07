import { signOut } from "../services/auth-service";
import type { AuthSessionState } from "../hooks/useAuthSession";
import heroBackgroundUrl from "../assets/background-guitarrist.jpg";
import logoUrl from "../assets/plectrum-logo.png";
import LanguageToggle from "../components/LanguageToggle";
import { copy, type Language } from "../i18n";

interface HomePageProps {
  auth: AuthSessionState;
  language: Language;
  onLanguageChange: (language: Language) => void;
  onNavigate: (path: string) => void;
}

const scalesAppUrl = import.meta.env.VITE_SCALES_APP_URL || "http://localhost:5173";

export default function HomePage({
  auth,
  language,
  onLanguageChange,
  onNavigate,
}: HomePageProps) {
  const t = copy[language];

  async function handleSignOut() {
    await signOut();
  }

  function handleDashboardAction() {
    if (!auth.user) {
      onNavigate("/login");
      return;
    }

    document.getElementById("dashboard")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <main className="landing-page">
      <div
        className="fixed-site-background"
        style={{ backgroundImage: `url(${heroBackgroundUrl})` }}
        aria-hidden="true"
      />

      <header className="site-header">
        <div className="site-header-inner">
          <a
            className="brand-lockup"
            href="/"
            onClick={(event) => {
              event.preventDefault();
              onNavigate("/");
            }}
          >
            <img className="brand-icon" src={logoUrl} alt="" aria-hidden="true" />
            <span className="brand-text">
              <strong>plectrum</strong>
              <small>{t.brandTagline}</small>
            </span>
          </a>

          <nav className="site-nav" aria-label="Principal">
            <a href="#features">{t.nav.features}</a>
            <a href="#pricing">{t.nav.pricing}</a>
            <a href="#dashboard">{t.nav.dashboard}</a>
            {auth.user ? (
              <button type="button" onClick={handleSignOut}>{t.nav.signOut}</button>
            ) : (
              <button type="button" onClick={() => onNavigate("/login")}>{t.nav.signIn}</button>
            )}
            <LanguageToggle
              language={language}
              label={t.languageToggleLabel}
              onChange={onLanguageChange}
            />
          </nav>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-center">
          <h1>{t.hero.title}</h1>
          <p>{t.hero.description}</p>
          <button className="dashboard-button" type="button" onClick={handleDashboardAction}>
            {auth.user ? t.hero.dashboardButton : t.hero.startButton}
          </button>
        </div>
      </section>

      <section className="practice-tools" id="features" aria-labelledby="tools-title">
        <div className="tools-heading">
          <h2 id="tools-title">{t.tools.title}</h2>
          <p>{t.tools.description}</p>
        </div>

        <div className="tool-grid" id="dashboard">
          {t.modules.map((module) => (
            <article className="tool-card" key={module.name}>
              <span className={module.available ? "tool-status available" : "tool-status"}>
                {module.status}
              </span>
              <h3>{module.name}</h3>
              <p>{module.description}</p>
              {module.available ? (
                <a
                  href={auth.user ? scalesAppUrl : "/login"}
                  onClick={(event) => {
                    if (!auth.user) {
                      event.preventDefault();
                      onNavigate("/login");
                    }
                  }}
                >
                  {auth.user ? t.moduleActions.open : t.moduleActions.signIn}
                </a>
              ) : (
                <button type="button" disabled>{t.moduleActions.comingSoon}</button>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="pricing-preview" id="pricing">
        <h2>{t.pricing.title}</h2>
        <p>{t.pricing.description}</p>
      </section>
    </main>
  );
}