export type Lang = 'es' | 'en'

const translations = {
  es: {
    nav: {
      projects: 'Proyectos',
      stack: 'Stack',
      about: 'Sobre mí',
      picks: 'Picks personales',
      hire: 'Contratar',
    },
    hero: {
      status: 'Sistema online',
      titleLine1: 'Ingeniero.',
      titleLine2: 'Científico',
      titleLine3: 'de Datos.',
      subtitle: 'Construyendo el futuro con código, datos y determinación.',
      available: 'Disponible para proyectos freelance',
      global: 'globales',
    },
    projects: {
      label: '— Proyectos',
      heading: 'Lo que he construido',
      scrollHint: '← scroll o arrastra →',
      swipeHint: '← Desliza para ver más →',
      terminal: ['Iniciando módulo...', 'Sistema listo', 'Cargando datos...', 'Pipeline activo'] as const,
      defaultPdf: 'Ver informe PDF',
      live: 'Ver en directo',
      prev: 'Proyecto anterior',
      next: 'Proyecto siguiente',
    },
    stack: {
      label: '— Stack técnico',
      heading: 'Con lo que trabajo',
      tools: 'Herramientas',
    },
    about: {
      label: '— Sobre mí',
      heading: 'Detrás del ingeniero',
    },
    picks: {
      label: '— Picks personales',
      heading: 'Picks personales',
      albums: { label: 'Álbumes en bucle', description: 'Lo que suena mientras codifico' },
      movies: { label: 'Películas top', description: 'Las que te hacen pensar después' },
    },
    footer: { builtWith: 'Construido con Next.js · Tailwind · Framer Motion · R3F' },
  },
  en: {
    nav: {
      projects: 'Projects',
      stack: 'Stack',
      about: 'About',
      picks: 'Personal picks',
      hire: 'Hire me',
    },
    hero: {
      status: 'System online',
      titleLine1: 'Engineer.',
      titleLine2: 'Data',
      titleLine3: 'Scientist.',
      subtitle: 'Building the future with code, data, and determination.',
      available: 'Available for freelance projects',
      global: 'worldwide',
    },
    projects: {
      label: '— Projects',
      heading: "What I've built",
      scrollHint: '← scroll or drag →',
      swipeHint: '← Swipe for more →',
      terminal: ['Initializing module...', 'System ready', 'Loading data...', 'Pipeline active'] as const,
      defaultPdf: 'View PDF report',
      live: 'Open live app',
      prev: 'Previous project',
      next: 'Next project',
    },
    stack: {
      label: '— Tech stack',
      heading: 'What I work with',
      tools: 'Tools',
    },
    about: {
      label: '— About me',
      heading: 'Behind the engineer',
    },
    picks: {
      label: '— Personal picks',
      heading: 'Personal picks',
      albums: { label: 'On repeat', description: 'What plays while I code' },
      movies: { label: 'Top films', description: 'The ones that make you think' },
    },
    footer: { builtWith: 'Built with Next.js · Tailwind · Framer Motion · R3F' },
  },
} as const

export default translations
