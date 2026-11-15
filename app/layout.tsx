import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { LanguageProvider } from '@/context/LanguageContext'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Pablo Martínez — Ingeniero · Data Scientist · Programador',
  description:
    'Portfolio de Pablo Martínez: Ingeniero, Científico de Datos y Programador Full-Stack. Disponible para proyectos freelance globales.',
  keywords: ['Pablo Martínez', 'Data Scientist', 'Ingeniero', 'Programador', 'Full-Stack', 'Freelance'],
  authors: [{ name: 'Pablo Martínez', url: 'https://www.fiverr.com/users/pmartinez_tech' }],
  openGraph: {
    title: 'Pablo Martínez — Engineer & Data Scientist',
    description: 'Construyendo el futuro con código, datos y determinación.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.variable} font-sans bg-void text-gray-100 antialiased overflow-x-hidden`}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
        {/* Cookieless page-view analytics (Vercel → Analytics) */}
        <Analytics />
      </body>
    </html>
  )
}
