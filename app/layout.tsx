import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { LanguageProvider } from '@/context/LanguageContext'
import { MotionProvider } from '@/context/MotionProvider'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Pablo Martínez — Ingeniero · Data Scientist · Programador',
  description:
    'Portfolio de Pablo Martínez: Ingeniero, Científico de Datos y Programador Full-Stack. Proyectos en producción como Wavez, el parte de olas de Gran Canaria. Disponible para proyectos freelance.',
  keywords: ['Pablo Martínez', 'Data Scientist', 'Ingeniero', 'Programador', 'Full-Stack', 'Freelance', 'Next.js', 'Python', 'Gran Canaria'],
  authors: [{ name: 'Pablo Martínez', url: SITE_URL }],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Pablo Martínez — Ingeniero & Data Scientist',
    description: 'Construyendo el futuro con código, datos y determinación.',
    url: '/',
    siteName: 'Pablo Martínez',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pablo Martínez — Ingeniero & Data Scientist',
    description: 'Construyendo el futuro con código, datos y determinación.',
  },
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Pablo Martínez',
  url: SITE_URL,
  jobTitle: 'Ingeniero de Datos y Programador Full-Stack',
  address: { '@type': 'PostalAddress', addressRegion: 'Gran Canaria', addressCountry: 'ES' },
  sameAs: [
    'https://github.com/pablomrtinezzz',
    'https://www.linkedin.com/in/pablomrtinezzz/',
    'https://www.fiverr.com/users/pmartinez_tech',
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.variable} font-sans bg-void text-gray-100 antialiased overflow-x-hidden`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <LanguageProvider>
          <MotionProvider>{children}</MotionProvider>
        </LanguageProvider>
        {/* Cookieless page-view analytics (Vercel → Analytics) */}
        <Analytics />
      </body>
    </html>
  )
}
