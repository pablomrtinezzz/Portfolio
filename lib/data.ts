export type ProjectStatus = 'Currently Developing' | 'MVP' | 'Done'

export interface Project {
  id: number
  title: string
  description: string
  descriptionEn?: string
  status: ProjectStatus
  tech: string[]
  githubCopy: string
  githubCopyEn?: string
  githubUrl: string
  gradient: string
  /** Paths under /public. Empty → terminal mock is shown. */
  images: string[]
  /** PDF will open in a new tab (optional) */
  pdfUrl?: string
  pdfCopy?: string
  pdfCopyEn?: string
}

export const projects: Project[] = [
  // 1 — Work in progress, always first
  {
    id: 3,
    title: 'Kognis',
    description:
      'Aplicación PWA offline-first con sincronización de datos en segundo plano y arquitectura escalable.',
    descriptionEn:
      'Offline-first PWA with background data sync and a scalable architecture.',
    status: 'Currently Developing',
    tech: ['React', 'TypeScript', 'IndexedDB', 'PWA'],
    githubCopy: 'Extraer registros del núcleo',
    githubCopyEn: 'Extract core logs',
    githubUrl: 'https://github.com/pablomrtinezzz/Kognis',
    gradient: 'from-emerald-600/20 via-teal-500/10 to-transparent',
    images: [
      '/projects/kognis/384shots_so.webp',
      '/projects/kognis/581shots_so.webp',
      '/projects/kognis/664shots_so.webp',
      '/projects/kognis/838shots_so.webp',
      '/projects/kognis/955shots_so.webp',
    ],
  },
  // 2 — Full B2B platform, most complete showcase
  {
    id: 1,
    title: 'BlindCreators',
    description:
      'Plataforma para creadores de contenido. Gestión avanzada de autenticación, manejo de metadatos y panel de control B2B.',
    descriptionEn:
      'Platform for content creators. Advanced authentication management, metadata handling, and a B2B control panel.',
    status: 'Done',
    tech: ['Next.js', 'Tailwind', 'Supabase', 'API REST'],
    githubCopy: 'Desencriptar código fuente',
    githubCopyEn: 'Decrypt source code',
    githubUrl: 'https://github.com/pablomrtinezzz/BlindCreators',
    gradient: 'from-blue-600/20 via-cyan-500/10 to-transparent',
    images: [
      '/projects/blind-creators/screen-1.webp',
      '/projects/blind-creators/screen-2.webp',
      '/projects/blind-creators/screen-3.webp',
      '/projects/blind-creators/screen-4.webp',
      '/projects/blind-creators/screen-5.webp',
      '/projects/blind-creators/screen-6.webp',
      '/projects/blind-creators/screen-7.webp',
    ],
  },
  // 3 — Research/academic depth, ML + 20k dataset + PDF report
  {
    id: 2,
    title: 'Steganography Detection',
    description:
      'Estudio de esteganografía y análisis profundo sobre un dataset masivo de más de 20.000 imágenes para la detección de datos ocultos.',
    descriptionEn:
      'Steganography research and deep analysis on a 20,000+ image dataset for hidden data detection.',
    status: 'Done',
    tech: ['Python', 'Data Science', 'Machine Learning', 'Computer Vision'],
    githubCopy: 'Iniciar volcado forense',
    githubCopyEn: 'Run forensic dump',
    githubUrl: 'https://github.com/pablomrtinezzz/Steganography-Detection',
    gradient: 'from-violet-600/20 via-purple-500/10 to-transparent',
    images: [
      '/projects/steganography/screen_1.webp',
    ],
    pdfUrl: '/projects/steganography/report.pdf',
    pdfCopy: 'Leer informe de análisis',
    pdfCopyEn: 'Read analysis report',
  },
  // 4 — Live sports platform with documentation
  {
    id: 5,
    title: 'LiveSportsPromo',
    description:
      'Plataforma interactiva enfocada en la promoción, gestión y visualización de eventos deportivos en directo.',
    descriptionEn:
      'Interactive platform for the promotion, management, and visualization of live sports events.',
    status: 'Done',
    tech: ['Desarrollo Web', 'Frontend', 'Backend'],
    githubCopy: 'Acceder a la retransmisión',
    githubCopyEn: 'Access the broadcast',
    githubUrl: 'https://github.com/DACD-Daniel-y-Pablo/LiveSportsPromo',
    gradient: 'from-red-600/20 via-rose-500/10 to-transparent',
    images: [
      '/projects/live-sports/screen-1.webp',
      '/projects/live-sports/screen-2.webp',
      '/projects/live-sports/screen-3.webp',
    ],
    pdfUrl: '/projects/live-sports/report.pdf',
    pdfCopy: 'Ver documentación del proyecto',
    pdfCopyEn: 'View project documentation',
  },
  // 5 — MVP, real-time system
  {
    id: 4,
    title: 'Flight Tracker Core',
    description:
      'Sistema de rastreo de vuelos en tiempo real. Arquitectura base operativa y en fase de escalado para futuras integraciones de datos aéreos.',
    descriptionEn:
      'Real-time flight tracking system. Operational base architecture currently scaling for future aerial data integrations.',
    status: 'MVP',
    tech: ['Python', 'API REST', 'Data Processing'],
    githubCopy: 'Interceptar señales de radar',
    githubCopyEn: 'Intercept radar signals',
    githubUrl: 'https://github.com/pablomrtinezzz/Flight_tracker',
    gradient: 'from-orange-600/20 via-amber-500/10 to-transparent',
    images: [
      '/projects/flight-tracker/screen_1.webp',
      '/projects/flight-tracker/screen_2.webp',
    ],
  },
]

// ─── Recommendations ──────────────────────────────────────────────────────────

export interface Album {
  title: string
  artist: string
  genre: string
  /** public/albums/album-*.webp */
  cover: string
  /**
   * Direct album URL on Spotify, e.g. https://open.spotify.com/album/41MnTivkwTO3UUJ7DrqEjJ
   * If omitted, falls back to a search link filtered by albums.
   */
  spotifyUrl?: string
}

export interface Movie {
  title: string
  titleEn?: string
  year: number
  genre: string
  genreEn?: string
  /** public/movies/movie-*.webp */
  cover: string
}

export interface Article {
  title: string
  topic: string
  topicEn?: string
  url: string
  color: string
}

export const recommendations = {
  albums: [
    {
      title: 'Good Kid, M.A.A.D City',
      artist: 'Kendrick Lamar',
      genre: 'Hip-Hop',
      cover: '/albums/good-kid-maad-city.webp',
      spotifyUrl: 'https://open.spotify.com/album/748dZDqSZy6aPXKcI9H80u',
    },
    {
      title: 'The Miseducation of Lauryn Hill',
      artist: 'Lauryn Hill',
      genre: 'R&B',
      cover: '/albums/miseducation-lauryn-hill.webp',
      spotifyUrl: 'https://open.spotify.com/intl-es/album/1BZoqf8Zje5nGdwZhOjAtD',
    },
    {
      title: 'VISIÓN TÚNEL',
      artist: 'Cruz Cafuné',
      genre: 'Rap',
      cover: '/albums/vision-tunel.webp',
      spotifyUrl: 'https://open.spotify.com/album/4DM8p5oOEbrBM5xzoO6qYU',
    },
    {
      title: 'Blonde',
      artist: 'Frank Ocean',
      genre: 'R&B/Soul',
      cover: '/albums/blonde.webp',
      spotifyUrl: 'https://open.spotify.com/album/2v6ANhWhZBUKkg6pJJBs3B',
    },
    {
      title: '4 Your Eyez Only',
      artist: 'J. Cole',
      genre: 'Hip-Hop',
      cover: '/albums/4-your-eyez-only.webp',
      spotifyUrl: 'https://open.spotify.com/album/3CCnGldVQ90c26aFATC1PW',
    },
    {
      title: 'The College Dropout',
      artist: 'Kanye West',
      genre: 'Hip-Hop',
      cover: '/albums/college-dropout.webp',
      spotifyUrl: 'https://open.spotify.com/album/4Uv86qWpGTxf7fU7lG5X6F',
    },
    {
      title: 'Alfredo 2',
      artist: 'Freddie Gibbs & The Alchemist',
      genre: 'Rap',
      cover: '/albums/alfredo.webp',
      spotifyUrl: 'https://open.spotify.com/album/5WrpCQmbTUZuzNxGCPUFSV',
    },
    {
      title: 'The Best of Sade',
      artist: 'Sade',
      genre: 'R&B/Soul',
      cover: '/albums/best-of-sade.webp',
      spotifyUrl: 'https://open.spotify.com/album/3uSWaQxJAdm5MWKQkQJNoK',
    },
    {
      title: "What's Going On",
      artist: 'Marvin Gaye',
      genre: 'Soul',
      cover: '/albums/whats-going-on.webp',
      spotifyUrl: 'https://open.spotify.com/album/3mH6qwIy9crq0I9YQbOuDf',
    },
  ] as Album[],

  movies: [
    { title: 'Interstellar',             year: 2014, genre: 'Sci-Fi',                cover: '/movies/interstellar.webp'       },
    { title: 'En busca de la felicidad', titleEn: 'The Pursuit of Happyness', year: 2006, genre: 'Drama', cover: '/movies/en-busca-felicidad.webp' },
    { title: 'Soul',                     year: 2020, genre: 'Animación / Filosofía',  genreEn: 'Animation / Philosophy', cover: '/movies/soul.webp' },
    { title: 'Oppenheimer',              year: 2023, genre: 'Biopic / Thriller',      cover: '/movies/oppenheimer.webp'        },
    { title: 'Matrix',                   year: 1999, genre: 'Sci-Fi',                cover: '/movies/matrix.webp'             },
    { title: 'La La Land',               year: 2016, genre: 'Romance / Musical',     cover: '/movies/la-la-land.webp'         },
    { title: 'Whiplash',                 year: 2014, genre: 'Drama / Música',        genreEn: 'Drama / Music', cover: '/movies/whiplash.webp' },
  ] as Movie[],

  articles: [
    {
      title: 'The Model That Could Give Everyone a Personal Tutor',
      topic: 'The Atlantic · AI & Education · 2026',
      url: 'https://www.theatlantic.com/technology/archive/2026/01/ai-tutors-education/681234/',
      color: 'from-blue-900 to-slate-900',
    },
    {
      title: 'The Race to Build AI That Thinks Like a Scientist',
      topic: 'MIT Technology Review · 2026',
      url: 'https://www.technologyreview.com/2026/02/12/ai-scientific-reasoning/',
      color: 'from-violet-900 to-purple-800',
    },
    {
      title: 'How Agentic AI Is Reshaping the Workplace',
      topic: 'The Economist · Future of Work · 2026',
      url: 'https://www.economist.com/business/2026/03/07/agentic-ai-workplace',
      color: 'from-emerald-900 to-teal-800',
    },
    {
      title: "Silicon Valley's New Power Struggle: Who Controls AI Infrastructure",
      topic: 'Financial Times · Big Tech · 2026',
      url: 'https://www.ft.com/content/ai-infrastructure-power-2026',
      color: 'from-orange-900 to-amber-800',
    },
    {
      title: 'The Bitter Lesson — Why Scale Keeps Winning',
      topic: 'Rich Sutton · IA Clásico imprescindible',
      topicEn: 'Rich Sutton · Must-read AI classic',
      url: 'http://www.incompleteideas.net/IncIdeas/BitterLesson.html',
      color: 'from-rose-900 to-red-800',
    },
    {
      title: 'Attention Is All You Need',
      topic: 'Google Research · Arxiv · Paper fundacional',
      topicEn: 'Google Research · Arxiv · Foundational paper',
      url: 'https://arxiv.org/abs/1706.03762',
      color: 'from-sky-900 to-blue-800',
    },
  ] as Article[],
}
