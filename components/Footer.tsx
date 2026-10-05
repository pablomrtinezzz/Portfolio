'use client'

import Link from 'next/link'
import { Github, ExternalLink, Linkedin, Terminal, Mail } from 'lucide-react'
import { useLang } from '@/context/LanguageContext'
import translations from '@/lib/i18n'

export default function Footer() {
  const { lang } = useLang()
  const tr = translations[lang].footer

  return (
    <footer className="relative border-t border-white/5 bg-void py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <Link
            href="/"
            className="flex items-center gap-2 font-mono text-sm text-neon-cyan hover:text-neon-blue transition-colors mb-2"
          >
            <Terminal className="w-4 h-4" />
            pablo@martinez:~$
          </Link>
          <p className="text-xs text-gray-700 font-mono">
            {tr.builtWith}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href="mailto:pablomrtinezzz@gmail.com"
            className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-emerald-400 transition-colors"
          >
            <Mail className="w-4 h-4" />
            Email
          </a>
          <Link
            href="https://github.com/pablomrtinezzz"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-white transition-colors"
          >
            <Github className="w-4 h-4" />
            GitHub
          </Link>
          <Link
            href="https://www.linkedin.com/in/pablomrtinezzz/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-blue-400 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
            LinkedIn
          </Link>
          <Link
            href="https://www.fiverr.com/users/pmartinez_tech"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-neon-cyan transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            Fiverr
          </Link>
          <p className="text-xs text-gray-700 font-mono">
            © {new Date().getFullYear()} Pablo Martínez
          </p>
        </div>
      </div>
    </footer>
  )
}
