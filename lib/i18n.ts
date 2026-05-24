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
    },
    stack: {
      label: '— Stack técnico',
      heading: 'Con lo que trabajo',
      tools: 'Herramientas',
    },
    about: {
      label: '— Sobre mí',
      heading: 'Detrás del ingeniero',
      erasmus: 'Erasmus en Polonia',
      japan: 'Japón en el radar',
    },
    picks: {
      label: '— Picks personales',
      heading: 'Picks personales',
      albums: { label: 'Álbumes en bucle', description: 'Lo que suena mientras codifico' },
      movies: { label: 'Películas top', description: 'Las que te hacen pensar después' },
      articles: { label: 'Lecturas', description: 'Artículos que vale la pena leer' },
      read: 'Leer →',
    },
    fiverr: {
      available: 'Disponible',
      heading: 'Contrata mis servicios',
      cta: 'Ver mi perfil en Fiverr',
      services: [
        { label: 'Data Science & ML', description: 'Modelos predictivos, análisis y visualización' },
        { label: 'Desarrollo Full-Stack', description: 'Webs y APIs escalables con Next.js + Python' },
        { label: 'Automatización', description: 'Scrapers, pipelines y bots inteligentes' },
      ],
    },
    spotify: { nowPlaying: 'Actualmente escuchando' },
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
    },
    stack: {
      label: '— Tech stack',
      heading: 'What I work with',
      tools: 'Tools',
    },
    about: {
      label: '— About me',
      heading: 'Behind the engineer',
      erasmus: 'Erasmus in Poland',
      japan: 'Japan on the radar',
    },
    picks: {
      label: '— Personal picks',
      heading: 'Personal picks',
      albums: { label: 'On repeat', description: 'What plays while I code' },
      movies: { label: 'Top films', description: 'The ones that make you think' },
      articles: { label: 'Reading list', description: 'Articles worth your time' },
      read: 'Read →',
    },
    fiverr: {
      available: 'Available',
      heading: 'Hire my services',
      cta: 'View my Fiverr profile',
      services: [
        { label: 'Data Science & ML', description: 'Predictive models, analysis and visualization' },
        { label: 'Full-Stack Development', description: 'Scalable web apps and APIs with Next.js + Python' },
        { label: 'Automation', description: 'Scrapers, pipelines and intelligent bots' },
      ],
    },
    spotify: { nowPlaying: 'Currently listening' },
    footer: { builtWith: 'Built with Next.js · Tailwind · Framer Motion · R3F' },
  },
} as const

export default translations
