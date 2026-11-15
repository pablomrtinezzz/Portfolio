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
  /** Public, deployed version of the project (optional) */
  liveUrl?: string
  gradient: string
  /** Paths under /public. Empty → terminal mock is shown. */
  images: string[]
  /** PDF will open in a new tab (optional) */
  pdfUrl?: string
  pdfCopy?: string
  pdfCopyEn?: string
}

export const projects: Project[] = [
  // 1 — Live product, always first
  {
    id: 6,
    title: 'Wavez',
    description:
      'Parte de olas de Gran Canaria en producción: nota de 0 a 10 por spot y hora a partir de modelos oceánicos abiertos, marea, viento, webcams en directo y fotos verificadas por GPS. Arquitectura hexagonal, datos refrescados con GitHub Actions y metodología publicada.',
    descriptionEn:
      'Live surf forecast for Gran Canaria: a 0–10 score per spot and hour built from open ocean models, tides, wind, live webcams and GPS-verified community photos. Hexagonal architecture, data refreshed by GitHub Actions and a published methodology.',
    status: 'MVP',
    tech: ['Next.js 16', 'TypeScript', 'Supabase', 'Open-Meteo', 'GitHub Actions'],
    githubCopy: 'Ver código fuente',
    githubCopyEn: 'View source code',
    githubUrl: 'https://github.com/pablomrtinezzz/Wavez',
    liveUrl: 'https://wavez-pi.vercel.app',
    gradient: 'from-sky-600/20 via-cyan-500/10 to-transparent',
    images: [
      '/projects/wavez/screen-1.webp',
      '/projects/wavez/screen-3.webp',
      '/projects/wavez/screen-2.webp',
      '/projects/wavez/screen-4.webp',
      '/projects/wavez/screen-5.webp',
    ],
    pdfUrl: 'https://wavez-pi.vercel.app/wavez-metodologia.pdf',
    pdfCopy: 'Leer la metodología',
    pdfCopyEn: 'Read the methodology',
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
      'Sistema orientado a eventos que captura partidos de fútbol en directo y el sentimiento en redes sociales, los persiste en un Event Store y Datamart y expone una API REST con promociones dinámicas según lo que pasa en el partido.',
    descriptionEn:
      'Event-driven system that captures live football events and social-media sentiment, persists them to an Event Store and Datamart, and exposes a REST API with dynamic, match-aware promotions.',
    status: 'Done',
    tech: ['Java 22', 'ActiveMQ', 'Event-Driven', 'SQLite', 'API REST'],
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
}
