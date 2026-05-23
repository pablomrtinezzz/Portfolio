'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Terminal, Menu, X } from 'lucide-react'
import { useLang } from '@/context/LanguageContext'
import translations from '@/lib/i18n'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { lang, setLang } = useLang()
  const tr = translations[lang]

  const navLinks = [
    { href: '#projects', label: tr.nav.projects },
    { href: '#stack', label: tr.nav.stack },
    { href: '#about', label: tr.nav.about },
    { href: '#picks', label: tr.nav.picks },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-void/80 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
      }`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 font-mono text-sm text-neon-cyan hover:text-neon-blue transition-colors"
        >
          <Terminal className="w-4 h-4" />
          <span className="hidden sm:inline">pablo@martinez:~$</span>
          <span className="sm:hidden">pm_</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-gray-400 hover:text-white transition-colors duration-200 relative group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-neon-cyan group-hover:w-full transition-all duration-300" />
            </Link>
          ))}

          {/* Language toggle */}
          <div className="flex items-center gap-1 font-mono text-xs">
            <button
              onClick={() => setLang('es')}
              className={`transition-colors ${lang === 'es' ? 'text-neon-cyan' : 'text-gray-600 hover:text-gray-400'}`}
            >
              ES
            </button>
            <span className="text-gray-700">/</span>
            <button
              onClick={() => setLang('en')}
              className={`transition-colors ${lang === 'en' ? 'text-neon-cyan' : 'text-gray-600 hover:text-gray-400'}`}
            >
              EN
            </button>
          </div>

          <Link
            href="https://www.fiverr.com/users/pmartinez_tech"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-1.5 text-sm font-medium border border-neon-cyan/40 text-neon-cyan rounded-lg hover:bg-neon-cyan/10 hover:border-neon-cyan transition-all duration-200"
          >
            {tr.nav.hire}
          </Link>
        </div>

        <button
          className="md:hidden text-gray-400 hover:text-white p-2"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-void/95 backdrop-blur-xl border-b border-white/5"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-300 hover:text-white transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              {/* Language toggle (mobile) */}
              <div className="flex items-center gap-2 font-mono text-xs">
                <button
                  onClick={() => setLang('es')}
                  className={`transition-colors ${lang === 'es' ? 'text-neon-cyan' : 'text-gray-600'}`}
                >
                  ES
                </button>
                <span className="text-gray-700">/</span>
                <button
                  onClick={() => setLang('en')}
                  className={`transition-colors ${lang === 'en' ? 'text-neon-cyan' : 'text-gray-600'}`}
                >
                  EN
                </button>
              </div>

              <Link
                href="https://www.fiverr.com/users/pmartinez_tech"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm font-medium border border-neon-cyan/40 text-neon-cyan rounded-lg text-center hover:bg-neon-cyan/10 transition-all"
                onClick={() => setMenuOpen(false)}
              >
                {tr.nav.hire}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
