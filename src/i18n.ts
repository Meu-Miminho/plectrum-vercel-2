export type Language = "pt-BR" | "en";

export const defaultLanguage: Language = "pt-BR";

export const languageLabels: Record<Language, string> = {
  "pt-BR": "PT",
  en: "EN",
};

export const copy = {
  "pt-BR": {
    brandTagline: "destrave o braço",
    nav: {
      features: "Recursos",
      pricing: "Planos",
      dashboard: "Painel",
      signIn: "Entrar",
      signOut: "Sair",
    },
    hero: {
      title: "Prática focada, resultados reais",
      description:
        "Domine o braço com exercícios interativos criados para guitarristas de todos os níveis",
      dashboardButton: "Ir para o painel",
      startButton: "Começar a praticar",
    },
    tools: {
      title: "Experimente nossas ferramentas de prática, grátis",
      description:
        "Comece com ferramentas essenciais de teoria musical -- sem cadastro obrigatório",
    },
    modules: [
      {
        name: "Escalas",
        description:
          "Explore escalas, modos e arpejos com um braço interativo.",
        status: "Disponível",
        available: true,
      },
      {
        name: "Acordes",
        description:
          "Veja desenhos de acordes, voicings e caminhos harmônicos pelo braço.",
        status: "Em breve",
        available: false,
      },
      {
        name: "Arpejos",
        description:
          "Pratique shapes, saltos de corda e padrões musicais por posição.",
        status: "Em breve",
        available: false,
      },
    ],
    moduleActions: {
      open: "Abrir ferramenta",
      signIn: "Entrar",
      comingSoon: "Em breve",
    },
    pricing: {
      title: "Comece grátis, evolua quando fizer sentido",
      description:
        "As ferramentas principais começam grátis. Recursos Pro podem entrar depois com histórico, nuvem e planejamento guiado.",
    },
    login: {
      loadingTitle: "Carregando sessão",
      alreadyInsideTitle: "Você já está dentro",
      activeAccount: "Sua conta está ativa como",
      goToPlatform: "Ir para plataforma",
      back: "Voltar",
      title: "Entre na plataforma",
      description:
        "Uma conta para acessar seus estudos de escalas, acordes, arpejos e outros módulos.",
    },
    auth: {
      modeLabel: "Modo de autenticação",
      signIn: "Entrar",
      signUp: "Criar conta",
      email: "E-mail",
      password: "Senha",
      wait: "Aguarde",
      createAccess: "Criar acesso",
      fallbackError: "Não foi possível concluir a autenticação.",
    },
    languageToggleLabel: "Idioma",
  },
  en: {
    brandTagline: "unlock the fretboard",
    nav: {
      features: "Features",
      pricing: "Pricing",
      dashboard: "Dashboard",
      signIn: "Sign In",
      signOut: "Sign Out",
    },
    hero: {
      title: "Focused Practice, Real Results",
      description:
        "Master the fretboard with interactive exercises designed for guitarists at every level",
      dashboardButton: "Go to Dashboard",
      startButton: "Start Practicing",
    },
    tools: {
      title: "Try Our Practice Tools, Free",
      description:
        "Get started with essential music theory tools -- no registration required",
    },
    modules: [
      {
        name: "Scales",
        description:
          "Explore scales, modes, and arpeggios with an interactive fretboard.",
        status: "Available",
        available: true,
      },
      {
        name: "Chords",
        description:
          "Browse chord shapes, voicings and harmonic paths across the neck.",
        status: "Soon",
        available: false,
      },
      {
        name: "Arpeggios",
        description:
          "Practice shapes, string skips and musical patterns by position.",
        status: "Soon",
        available: false,
      },
    ],
    moduleActions: {
      open: "Open Tool",
      signIn: "Sign In",
      comingSoon: "Coming Soon",
    },
    pricing: {
      title: "Start Free, Upgrade When Ready",
      description:
        "All core tools start free. Pro features can come later with history, cloud storage and guided planning.",
    },
    login: {
      loadingTitle: "Loading session",
      alreadyInsideTitle: "You are already in",
      activeAccount: "Your account is active as",
      goToPlatform: "Go to platform",
      back: "Back",
      title: "Enter the platform",
      description:
        "One account for your scales, chords, arpeggios and other practice modules.",
    },
    auth: {
      modeLabel: "Authentication mode",
      signIn: "Sign In",
      signUp: "Create account",
      email: "Email",
      password: "Password",
      wait: "Please wait",
      createAccess: "Create access",
      fallbackError: "Could not complete authentication.",
    },
    languageToggleLabel: "Language",
  },
} as const;