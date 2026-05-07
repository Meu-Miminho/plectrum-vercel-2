import { signOut } from "../services/auth-service";
import type { AuthSessionState } from "../hooks/useAuthSession";
import LanguageToggle from "../components/LanguageToggle";
import { copy, type Language } from "../i18n";

interface HomePageProps {
  auth: AuthSessionState;
  language: Language;
  onLanguageChange: (language: Language) => void;
  onNavigate: (path: string) => void;
}

const scalesAppUrl = import.meta.env.VITE_SCALES_APP_URL || "http://localhost:5173";

// Images from the new design
const heroImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuCf7uhQCy9n1TGjB23uMIxeXLpNMbO-0aLUqm39XWslxz15R-f3fCfax7AmZtF9UqH423VoIK00a000zLtCqzwg19trLQvXg8_0fYQVNi0rAUtONG_zT4fZJcDGzZdfHzG1lA695PabQTR-TK3qG00bzlGTp5KVw2pQjm4zBwU-sI__UDOHdhGERXavTWH8bK93zoZTd8PnouYm1SCZ_xAEFFuqH44P7ptvSKaPwxqmBInE2J12rQyd48mpt16pmo7u7MJWqWXObS56";
const scalesImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuBrHB2cNQJWOqXxhCl-tsb9--A7u3dAlKPA_26-BvENT89nam2yeyRt_e83hnu6Z5p5dYFn3cn2xQOJAn6-WoNtMZSKp_URjhtUf67o64VTuNz87SOiqbNH0Hu9xzONgLShCu-Oerw07XRI5mTW61myGbxUZJ7_KyXBKpCYfmbhd2wSe-FFFULhaw_IRqdZK5WiImU2cR_SzbsHBf-p0vEtDYl7B_Zj7VFsOIxiIDFLLzPWCbQ4vw6kB1tHZvEbqUNuP_rYYQSoa16i";
const chordsImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuALsJG67FJS8HHDCvObWPJ4qQ9xQqTonhNlZ0QXw9qxS4DrnDzoZCUusM-Gh5o7LslrweVrhBj9oZ-mTk8TCJf4OnOXNNIkf8oqqH-n79kT96irZTnjBPgxJcZ5s36aXUmfolUuStpn9rCkQLZB0SVP_b5hnnkSw64DM1ZUEv9W7_K9baTL4ECX3tNQtorXbOdMm2zFyUhBqfgVER7Xaux2mT5F6FRCVVy01z51O5pVY_-e2TccFr4Wlqydvmu_wRVe6L6uIwuWwmk9";
const arpeggiosImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuA2BkaExCBHojSmeetet90BEv87EVCITMInTRxfzE9JL3bi0p5QNQk0ma_NtE1rABb9ECMgvnTrEAc8cSt03XjQw7jWeE71ZXy_QQjc9ymuqi0GpXw_e0sJxGZnYI3S6G8gF3wWc0enDZ_mW9aAtUM09xdUT3Cf489EfhfPlZ8mQwSqinDiZrASyNMmy2X-kxwRRx_QV0s2Bynd6xQTTTJCDp0hFesZH-6qSI3UA6tzJjHBeOo8IoQ8MdjQAsjb5dWpDv_ghHBgnzrO";
const technicalImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuD_ipcjeu6po6qfN24Pl-y5YvvGOcW2IC6H2DkcShhisn2NoWid00oqh71IzDHYTympuGcz2GVOdjaaM_TjwXu4Kc1IiHkv5eGFVIIH3aYnf5JhSkZDVYPgHphEU_FNXeZXBoklie2Uifxcg6WH4MDYWho68dUALvg7qUi6k0UB2HdY7cGz1ZJ7SRtyA5-ROfvnX6UuH4yHbwYFuAhm4eQImJOMZm0dADc-fhfluXo1x52fr4gWrlRdX0tHGDNVzPd6UmnAKWXgYCHc";

const moduleImages = [scalesImage, chordsImage, arpeggiosImage];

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
    <div className="bg-background text-on-background min-h-screen overflow-x-hidden">
      {/* Header */}
      <header className="bg-surface/90 backdrop-blur-md border-b border-white/5 sticky top-0 z-50">
        <div className="flex justify-between items-center w-full px-8 md:px-20 max-w-[1440px] mx-auto h-20 md:h-28">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/");
            }}
            className="font-display text-2xl md:text-4xl tracking-[0.2em] uppercase hover:text-primary transition-colors"
          >
            PLECTRUM
          </a>

          <nav className="hidden lg:flex items-center gap-12 xl:gap-16">
            <a
              href="#features"
              className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary"
            >
              {t.nav.features}
            </a>
            <a
              href="#pricing"
              className="text-[10px] font-bold uppercase tracking-[0.3em] text-on-surface-variant hover:text-white transition-colors"
            >
              {t.nav.pricing}
            </a>
            <a
              href="#dashboard"
              className="text-[10px] font-bold uppercase tracking-[0.3em] text-on-surface-variant hover:text-white transition-colors"
            >
              {t.nav.dashboard}
            </a>
          </nav>

          <div className="flex items-center gap-4 md:gap-10">
            <LanguageToggle
              language={language}
              label={t.languageToggleLabel}
              onChange={onLanguageChange}
            />
            {auth.user ? (
              <button
                type="button"
                onClick={handleSignOut}
                className="text-[10px] font-bold uppercase tracking-[0.3em] text-on-surface-variant hover:text-white transition-colors"
              >
                {t.nav.signOut}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate("/login")}
                className="text-[10px] font-bold uppercase tracking-[0.3em] text-on-surface-variant hover:text-white transition-colors"
              >
                {t.nav.signIn}
              </button>
            )}
            <button
              type="button"
              onClick={handleDashboardAction}
              className="hidden md:block bg-primary text-white px-6 md:px-10 py-3 md:py-4 text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all"
            >
              {auth.user ? t.hero.dashboardButton : t.hero.startButton}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-8 md:px-20 py-32 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            className="w-full h-full object-cover grayscale"
            src={heroImage}
            alt=""
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-5xl space-y-16 md:space-y-20">
          <div className="space-y-6 md:space-y-8">
            <span className="text-[11px] font-bold uppercase tracking-[0.5em] text-secondary block">
              {t.brandTagline}
            </span>
            <h1 className="font-display text-5xl md:text-7xl lg:text-9xl academic-spacing leading-[1.1] text-balance">
              {t.hero.title.split(",")[0]},<br />
              <span className="italic font-light">{t.hero.title.split(",")[1] || t.hero.title}</span>
            </h1>
          </div>

          <div className="max-w-3xl mx-auto space-y-12 md:space-y-16">
            <p className="text-on-surface-variant font-body text-lg md:text-xl lg:text-2xl leading-relaxed font-light text-pretty">
              {t.hero.description}
            </p>
            <button
              type="button"
              onClick={handleDashboardAction}
              className="group relative inline-flex items-center justify-center px-12 md:px-16 py-6 md:py-7 border border-white/20 text-[11px] font-bold uppercase tracking-[0.4em] hover:border-primary transition-all overflow-hidden"
            >
              <span className="relative z-10 group-hover:text-white transition-colors">
                {auth.user ? t.hero.dashboardButton : t.hero.startButton}
              </span>
              <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </button>
          </div>
        </div>
      </section>

      {/* Curriculum: High Contrast Grid */}
      <section id="features" className="py-32 md:py-64 px-8 md:px-20 max-w-[1440px] mx-auto">
        <div className="text-center mb-24 md:mb-40 space-y-6">
          <h2 className="font-display text-4xl md:text-6xl italic">{t.tools.title}</h2>
          <div className="h-px w-32 bg-secondary mx-auto" />
          <p className="text-on-surface-variant text-sm md:text-base max-w-2xl mx-auto">
            {t.tools.description}
          </p>
        </div>

        <div id="dashboard" className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-24">
          {t.modules.map((module, index) => (
            <article key={module.name} className="group space-y-8 md:space-y-12 flex flex-col items-center text-center">
              <div className="w-full aspect-[4/5] monochrome-border p-3 overflow-hidden bg-surface-container-highest">
                <img
                  className="w-full h-full object-cover bw-filter group-hover:scale-105 transition-transform duration-500"
                  src={moduleImages[index]}
                  alt={module.name}
                />
              </div>
              <div className="space-y-4 md:space-y-6">
                <span
                  className={`inline-block text-[9px] font-bold uppercase tracking-widest px-3 py-1 ${
                    module.available
                      ? "bg-primary text-white"
                      : "border border-white/20 text-on-surface-variant"
                  }`}
                >
                  {module.status}
                </span>
                <h3 className="font-display text-3xl md:text-4xl italic">{module.name}</h3>
                <p className="text-on-surface-variant text-[11px] leading-loose font-medium uppercase tracking-[0.2em] px-4">
                  {module.description}
                </p>
                {module.available ? (
                  <a
                    href={auth.user ? scalesAppUrl : "/login"}
                    onClick={(e) => {
                      if (!auth.user) {
                        e.preventDefault();
                        onNavigate("/login");
                      }
                    }}
                    className="inline-block w-full py-5 border border-white/20 text-[10px] font-bold uppercase tracking-[0.3em] hover:border-primary hover:text-primary transition-all"
                  >
                    {auth.user ? t.moduleActions.open : t.moduleActions.signIn}
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="w-full py-5 border border-white/10 text-[10px] font-bold uppercase tracking-[0.3em] text-on-surface-variant/50 cursor-not-allowed"
                  >
                    {t.moduleActions.comingSoon}
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Path Visualizer */}
      <section className="py-32 md:py-64 bg-surface relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-8 md:px-20">
          <div className="text-center mb-32 md:mb-48 space-y-6">
            <h2 className="font-display text-4xl md:text-6xl italic">
              {language === "pt-BR" ? "Visualizador de Caminho" : "Path Visualizer"}
            </h2>
            <p className="text-[11px] font-bold uppercase tracking-[0.5em] text-on-surface-variant">
              {language === "pt-BR"
                ? "O mapa sequencial para dominio tecnico absoluto"
                : "The sequential roadmap to technical absolute"}
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Vertical Spine */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px timeline-line -translate-x-1/2 opacity-30" />

            <div className="space-y-24 md:space-y-40 relative">
              {/* Level 01 */}
              <div className="flex flex-col md:flex-row items-center gap-8 md:gap-0">
                <div className="md:w-1/2 md:pr-24 text-center md:text-right order-2 md:order-1">
                  <h3 className="font-display text-2xl md:text-3xl italic mb-4">
                    {language === "pt-BR" ? "Mecanica Fundamental" : "Foundational Mechanics"}
                  </h3>
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-on-surface-variant">
                    {language === "pt-BR"
                      ? "Otimizacao de postura, calibracao do angulo da palheta e consciencia tatil."
                      : "Posture optimization, pick-angle calibration, and tactile awareness."}
                  </p>
                </div>
                <div className="relative z-10 w-12 h-12 flex items-center justify-center order-1 md:order-2">
                  <div className="absolute inset-0 bg-primary rounded-full progress-glow" />
                  <span className="relative text-[10px] font-bold">01</span>
                </div>
                <div className="md:w-1/2 md:pl-24 order-3 hidden md:block" />
              </div>

              {/* Level 02 */}
              <div className="flex flex-col md:flex-row items-center gap-8 md:gap-0">
                <div className="md:w-1/2 md:pr-24 order-1 hidden md:block" />
                <div className="relative z-10 w-12 h-12 flex items-center justify-center order-1 md:order-2">
                  <div className="absolute inset-0 border border-secondary bg-surface rounded-full" />
                  <span className="relative text-secondary text-[10px] font-bold">02</span>
                </div>
                <div className="md:w-1/2 md:pl-24 text-center md:text-left order-2 md:order-3">
                  <h3 className="font-display text-2xl md:text-3xl italic mb-4">
                    {language === "pt-BR" ? "Integracao Harmonica" : "Harmonic Integration"}
                  </h3>
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-on-surface-variant">
                    {language === "pt-BR"
                      ? "Visualizacao do braco atraves da sintese CAGED/3NPS."
                      : "Fretboard visualization through CAGED/3NPS synthesis."}
                  </p>
                </div>
              </div>

              {/* Level 03 */}
              <div className="flex flex-col md:flex-row items-center gap-8 md:gap-0">
                <div className="md:w-1/2 md:pr-24 text-center md:text-right order-2 md:order-1">
                  <h3 className="font-display text-2xl md:text-3xl italic mb-4">
                    {language === "pt-BR" ? "Velocidade e Precisao" : "Speed & Precision"}
                  </h3>
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-on-surface-variant">
                    {language === "pt-BR"
                      ? "Treino em rajadas, subdivisao ritmica e deslocamento economico."
                      : "Burst training, rhythmic subdivision, and economy displacement."}
                  </p>
                </div>
                <div className="relative z-10 w-12 h-12 flex items-center justify-center order-1 md:order-2">
                  <div className="absolute inset-0 border border-primary bg-surface rounded-full" />
                  <span className="relative text-primary text-[10px] font-bold">03</span>
                </div>
                <div className="md:w-1/2 md:pl-24 order-3 hidden md:block" />
              </div>

              {/* Level 04 */}
              <div className="flex flex-col md:flex-row items-center gap-8 md:gap-0">
                <div className="md:w-1/2 md:pr-24 order-1 hidden md:block" />
                <div className="relative z-10 w-12 h-12 flex items-center justify-center order-1 md:order-2">
                  <div className="absolute inset-0 bg-secondary rounded-full shadow-[0_0_30px_rgba(179,120,45,0.4)]" />
                  <span className="relative text-[10px] font-bold text-white">04</span>
                </div>
                <div className="md:w-1/2 md:pl-24 text-center md:text-left order-2 md:order-3">
                  <h3 className="font-display text-2xl md:text-3xl italic mb-4">
                    {language === "pt-BR" ? "Dominio Cognitivo" : "Cognitive Mastery"}
                  </h3>
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-on-surface-variant">
                    {language === "pt-BR"
                      ? "Calculo improvisacional em tempo real e transcendencia estilistica."
                      : "Real-time improvisational calculus and stylistic transcendence."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features: Technical Specs */}
      <section className="py-32 md:py-64 px-8 md:px-20 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 md:gap-40 items-center">
          <div className="space-y-12 md:space-y-20">
            <div className="space-y-6">
              <span className="text-[11px] font-bold uppercase tracking-[0.5em] text-primary">
                {language === "pt-BR" ? "Especificacoes Tecnicas" : "Technical Specifications"}
              </span>
              <h2 className="font-display text-5xl md:text-7xl lg:text-8xl academic-spacing leading-tight">
                {language === "pt-BR" ? "Precisao" : "Analytical"} <br />
                <span className="italic font-light">
                  {language === "pt-BR" ? "Analitica." : "Precision."}
                </span>
              </h2>
            </div>

            <div className="space-y-12 md:space-y-16">
              <div className="group">
                <div className="flex justify-between items-end mb-6">
                  <h5 className="text-[11px] font-bold uppercase tracking-[0.3em]">
                    {language === "pt-BR" ? "Controle de Latencia" : "Latency Control"}
                  </h5>
                  <span className="text-[11px] font-mono font-bold text-primary">0.02MS</span>
                </div>
                <div className="h-px bg-white/5 w-full group-hover:bg-primary transition-all duration-500" />
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-on-surface-variant mt-6 leading-relaxed">
                  {language === "pt-BR"
                    ? "Monitoramento temporal em tempo real da sincronizacao do ataque da palheta."
                    : "Real-time temporal monitoring of pick-attack synchronization."}
                </p>
              </div>

              <div className="group">
                <div className="flex justify-between items-end mb-6">
                  <h5 className="text-[11px] font-bold uppercase tracking-[0.3em]">
                    {language === "pt-BR" ? "Mapeamento Modal" : "Modal Mapping"}
                  </h5>
                  <span className="text-[11px] font-mono font-bold text-secondary">
                    {language === "pt-BR" ? "ATIVO" : "ACTIVE"}
                  </span>
                </div>
                <div className="h-px bg-white/5 w-full group-hover:bg-secondary transition-all duration-500" />
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-on-surface-variant mt-6 leading-relaxed">
                  {language === "pt-BR"
                    ? "Visualizacao dinamica de relacoes intervalicas em sistemas de afinacao variaveis."
                    : "Dynamic visualization of intervallic relationships in variable tuning systems."}
                </p>
              </div>

              <div className="group">
                <div className="flex justify-between items-end mb-6">
                  <h5 className="text-[11px] font-bold uppercase tracking-[0.3em]">
                    {language === "pt-BR" ? "Feedback Neural" : "Neural Feedback"}
                  </h5>
                  <span className="text-[11px] font-mono font-bold text-primary">
                    {language === "pt-BR" ? "IA-OTIMIZADO" : "AI-OPTIMIZED"}
                  </span>
                </div>
                <div className="h-px bg-white/5 w-full group-hover:bg-primary transition-all duration-500" />
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-on-surface-variant mt-6 leading-relaxed">
                  {language === "pt-BR"
                    ? "Identificacao algoritmica de gargalos fisiologicos no desempenho mecanico."
                    : "Algorithmic identification of physiological bottlenecks in mechanical performance."}
                </p>
              </div>
            </div>
          </div>

          <div className="relative monochrome-border p-6 bg-surface-container-highest">
            <img
              className="w-full aspect-square object-cover grayscale brightness-75"
              src={technicalImage}
              alt=""
            />
            <div className="absolute -bottom-10 -right-10 bg-primary p-8 md:p-12 hidden xl:block shadow-2xl">
              <div className="space-y-3">
                <div className="text-[9px] font-bold uppercase tracking-[0.4em] text-white/70">
                  {language === "pt-BR" ? "Status de Calibracao" : "Calibration Status"}
                </div>
                <div className="text-lg md:text-xl font-display italic text-white leading-none">
                  {language === "pt-BR" ? "Otimizado para Consulta" : "Optimized for Inquiry"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 md:py-64 bg-surface px-8 md:px-20">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-24 md:mb-40 space-y-6">
            <h2 className="font-display text-4xl md:text-6xl italic">{t.pricing.title}</h2>
            <p className="text-[11px] font-bold uppercase tracking-[0.5em] text-on-surface-variant max-w-2xl mx-auto">
              {t.pricing.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-white/5">
            {/* Tier 1 */}
            <div className="p-12 md:p-20 border-b md:border-b-0 md:border-r border-white/5 space-y-12 md:space-y-16 flex flex-col justify-between hover:bg-white/5 transition-colors duration-500">
              <div className="space-y-8 md:space-y-10">
                <h4 className="text-[11px] font-bold uppercase tracking-[0.4em] text-on-surface-variant">
                  {language === "pt-BR" ? "Associado" : "Associate"}
                </h4>
                <div className="font-display text-5xl md:text-6xl italic">
                  $29
                  <span className="text-[10px] font-medium font-body uppercase tracking-[0.2em] not-italic opacity-40 ml-2">
                    /{language === "pt-BR" ? "mes" : "mth"}
                  </span>
                </div>
                <ul className="space-y-6 md:space-y-8 text-[11px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">
                  <li className="flex items-center gap-4">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    {language === "pt-BR" ? "Arquivos Teoricos" : "Theoretical Archives"}
                  </li>
                  <li className="flex items-center gap-4">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    {language === "pt-BR" ? "Notacao Padrao" : "Standard Notation"}
                  </li>
                  <li className="flex items-center gap-4">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    {language === "pt-BR" ? "Seminarios Bimestrais" : "Bi-Monthly Seminars"}
                  </li>
                </ul>
              </div>
              <button
                type="button"
                className="w-full py-5 md:py-6 border border-white/20 text-[10px] font-bold uppercase tracking-[0.3em] hover:border-primary hover:text-primary transition-all"
              >
                {language === "pt-BR" ? "Selecionar Protocolo" : "Select Protocol"}
              </button>
            </div>

            {/* Tier 2 (Featured) */}
            <div className="p-12 md:p-20 space-y-12 md:space-y-16 flex flex-col justify-between bg-primary text-white relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-[60px] group-hover:scale-150 transition-transform duration-1000" />
              <div className="space-y-8 md:space-y-10 relative z-10">
                <div className="flex justify-between items-center">
                  <h4 className="text-[11px] font-bold uppercase tracking-[0.4em]">
                    {language === "pt-BR" ? "Membro" : "Fellow"}
                  </h4>
                  <span className="text-[9px] font-bold uppercase tracking-widest bg-secondary text-white px-3 py-1 italic">
                    {language === "pt-BR" ? "Recomendado" : "Recommended"}
                  </span>
                </div>
                <div className="font-display text-5xl md:text-6xl italic">
                  $59
                  <span className="text-[10px] font-medium font-body uppercase tracking-[0.2em] not-italic opacity-70 ml-2">
                    /{language === "pt-BR" ? "mes" : "mth"}
                  </span>
                </div>
                <ul className="space-y-6 md:space-y-8 text-[11px] font-bold uppercase tracking-[0.2em] text-white/80">
                  <li className="flex items-center gap-4">
                    <span className="w-1.5 h-1.5 bg-white rounded-full" />
                    {language === "pt-BR" ? "Metodologia Completa" : "Complete Methodology"}
                  </li>
                  <li className="flex items-center gap-4">
                    <span className="w-1.5 h-1.5 bg-white rounded-full" />
                    {language === "pt-BR" ? "Labs de Performance Neural" : "Neural Performance Labs"}
                  </li>
                  <li className="flex items-center gap-4">
                    <span className="w-1.5 h-1.5 bg-white rounded-full" />
                    {language === "pt-BR" ? "Sessoes Opticas 4K" : "4K Optical Sessions"}
                  </li>
                </ul>
              </div>
              <button
                type="button"
                className="w-full py-5 md:py-6 bg-white text-primary text-[10px] font-bold uppercase tracking-[0.4em] hover:bg-secondary hover:text-white transition-all relative z-10"
              >
                {language === "pt-BR" ? "Garantir Acesso" : "Secure Access"}
              </button>
            </div>

            {/* Tier 3 */}
            <div className="p-12 md:p-20 border-t md:border-t-0 md:border-l border-white/5 space-y-12 md:space-y-16 flex flex-col justify-between hover:bg-white/5 transition-colors duration-500">
              <div className="space-y-8 md:space-y-10">
                <h4 className="text-[11px] font-bold uppercase tracking-[0.4em] text-on-surface-variant">
                  {language === "pt-BR" ? "Emerito" : "Emeritus"}
                </h4>
                <div className="font-display text-5xl md:text-6xl italic">
                  $99
                  <span className="text-[10px] font-medium font-body uppercase tracking-[0.2em] not-italic opacity-40 ml-2">
                    /{language === "pt-BR" ? "mes" : "mth"}
                  </span>
                </div>
                <ul className="space-y-6 md:space-y-8 text-[11px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">
                  <li className="flex items-center gap-4">
                    <span className="w-1.5 h-1.5 bg-secondary rounded-full" />
                    {language === "pt-BR" ? "Mentoria Personalizada" : "Bespoke Mentorship"}
                  </li>
                  <li className="flex items-center gap-4">
                    <span className="w-1.5 h-1.5 bg-secondary rounded-full" />
                    {language === "pt-BR" ? "Feedback por Revisao de Pares" : "Peer-Review Feedback"}
                  </li>
                  <li className="flex items-center gap-4">
                    <span className="w-1.5 h-1.5 bg-secondary rounded-full" />
                    {language === "pt-BR" ? "Arquivo de Manuscritos" : "Manuscript Archive"}
                  </li>
                </ul>
              </div>
              <button
                type="button"
                className="w-full py-5 md:py-6 border border-white/20 text-[10px] font-bold uppercase tracking-[0.3em] hover:border-secondary hover:text-secondary transition-all"
              >
                {language === "pt-BR" ? "Enviar Consulta" : "Submit Inquiry"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-20 md:py-40 px-8 md:px-20 bg-surface-container-lowest">
        <div className="max-w-[1440px] mx-auto space-y-16 md:space-y-32">
          <div className="flex flex-col md:flex-row justify-between items-start gap-16 md:gap-24">
            <div className="space-y-8 md:space-y-10 max-w-sm">
              <div className="font-display text-3xl md:text-4xl tracking-[0.2em] uppercase">PLECTRUM</div>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-on-surface-variant leading-loose">
                {language === "pt-BR"
                  ? "O padrao definitivo para pedagogia digital de guitarra e refinamento tecnico."
                  : "The authoritative standard for digital guitar pedagogy and technical refinement."}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24">
              <div className="space-y-6 md:space-y-8">
                <h6 className="text-[11px] font-bold uppercase tracking-[0.5em] text-primary">
                  {language === "pt-BR" ? "Instituicao" : "Institution"}
                </h6>
                <nav className="flex flex-col gap-4 md:gap-5 text-[10px] font-bold uppercase tracking-[0.3em] text-on-surface-variant">
                  <a href="#" className="hover:text-white transition-colors">
                    {language === "pt-BR" ? "Nossa Equipe" : "Our Faculty"}
                  </a>
                  <a href="#" className="hover:text-white transition-colors">
                    {language === "pt-BR" ? "Metodologia" : "Methodology"}
                  </a>
                  <a href="#" className="hover:text-white transition-colors">
                    {language === "pt-BR" ? "Pesquisa" : "Research"}
                  </a>
                </nav>
              </div>

              <div className="space-y-6 md:space-y-8">
                <h6 className="text-[11px] font-bold uppercase tracking-[0.5em] text-secondary">
                  {language === "pt-BR" ? "Governanca" : "Governance"}
                </h6>
                <nav className="flex flex-col gap-4 md:gap-5 text-[10px] font-bold uppercase tracking-[0.3em] text-on-surface-variant">
                  <a href="#" className="hover:text-white transition-colors">
                    {language === "pt-BR" ? "Termos" : "Terms"}
                  </a>
                  <a href="#" className="hover:text-white transition-colors">
                    {language === "pt-BR" ? "Privacidade" : "Privacy"}
                  </a>
                  <a href="#" className="hover:text-white transition-colors">
                    {language === "pt-BR" ? "Etica" : "Ethics"}
                  </a>
                </nav>
              </div>

              <div className="space-y-6 md:space-y-8">
                <h6 className="text-[11px] font-bold uppercase tracking-[0.5em] text-primary">
                  {language === "pt-BR" ? "Contato" : "Inquiry"}
                </h6>
                <nav className="flex flex-col gap-4 md:gap-5 text-[10px] font-bold uppercase tracking-[0.3em] text-on-surface-variant">
                  <a href="#" className="hover:text-white transition-colors">
                    {language === "pt-BR" ? "Contato" : "Contact"}
                  </a>
                  <a href="#" className="hover:text-white transition-colors">
                    {language === "pt-BR" ? "Suporte" : "Support"}
                  </a>
                </nav>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-12 md:pt-16 border-t border-white/5 gap-8 md:gap-12">
            <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-on-surface-variant/50 text-center md:text-left">
              &copy; {new Date().getFullYear()} PLECTRUM DIGITAL INDUSTRIES.{" "}
              {language === "pt-BR" ? "TODOS OS DIREITOS RESERVADOS." : "ALL RIGHTS RESERVED."}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
