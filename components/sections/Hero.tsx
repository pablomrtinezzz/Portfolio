'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Github, ChevronDown, Linkedin, Mail, ArrowRight } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import { useLang } from '@/context/LanguageContext'
import translations from '@/lib/i18n'

const HeroScene = dynamic(() => import('@/components/three/HeroScene'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-void" />,
})

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.14, delayChildren: 0.4 } },
}

const item = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1] } },
}

export default function Hero() {
  const { lang } = useLang()
  const tr = translations[lang].hero
  // The 3D background is decorative: skip it for people who ask for less motion
  const reduceMotion = useReducedMotion()

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-void">
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

      {!reduceMotion && (
        <div className="absolute inset-0 pointer-events-none">
          <HeroScene />
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-radial from-transparent via-void/60 to-void pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-void to-transparent pointer-events-none" />
      <div className="scanline pointer-events-none" />

      <motion.div
        className="relative z-10 max-w-6xl mx-auto px-6 pt-24 text-center"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Latest work */}
        <motion.div variants={item} className="flex justify-center mb-6">
          <Link
            href="#projects"
            className="group inline-flex items-center gap-2 px-3 py-1.5 font-mono text-xs border border-neon-cyan/30 bg-neon-cyan/5 text-neon-cyan rounded-full backdrop-blur-sm hover:border-neon-cyan hover:bg-neon-cyan/10 transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse" />
            <span className="text-white/80">{tr.newLabel}</span>
            <span className="sm:hidden">Wavez</span>
            <span className="hidden sm:inline">{tr.newProject}</span>
            <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        <motion.h1
          variants={item}
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-none mb-6"
        >
          <span className="text-white">{tr.titleLine1}</span>
          <br />
          <span className="text-gradient-neon">{tr.titleLine2}</span>
          <br />
          <span className="text-white">{tr.titleLine3}</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {tr.subtitle}{' '}
          <br className="hidden md:block" />
          {tr.available}{' '}
          <span className="text-neon-cyan font-medium">{tr.global}</span>.
        </motion.p>

        <motion.div variants={item} className="flex flex-col items-center gap-5">
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            {/* Primary: hire */}
            <Link
              href="https://www.fiverr.com/users/pmartinez_tech"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-base text-void bg-neon-blue overflow-hidden transition-transform duration-200 hover:scale-[1.03] animate-glow-pulse"
            >
              <span className="relative z-10">{tr.hire}</span>
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </Link>

            {/* Secondary: see the work */}
            <Link
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-mono text-base border border-neon-cyan/40 text-neon-cyan hover:border-neon-cyan hover:bg-neon-cyan/5 transition-all duration-200"
            >
              {tr.seeProjects}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Channels */}
          <div className="flex items-center gap-2">
            <a
              href="mailto:pablomrtinezzz@gmail.com"
              className="inline-flex items-center gap-2 px-4 py-2 font-mono text-sm rounded-lg text-gray-400 hover:text-emerald-400 hover:bg-white/5 transition-colors"
            >
              <Mail className="w-4 h-4" />
              Email
            </a>
            <Link
              href="https://github.com/pablomrtinezzz"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 font-mono text-sm rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <Github className="w-4 h-4" />
              GitHub
            </Link>
            <Link
              href="https://www.linkedin.com/in/pablomrtinezzz/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 font-mono text-sm rounded-lg text-gray-400 hover:text-blue-400 hover:bg-white/5 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </Link>
          </div>
        </motion.div>

        <motion.div variants={item} className="mt-14 flex flex-col items-center gap-2">
          <span className="font-mono text-xs text-gray-600 tracking-widest uppercase">scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-4 h-4 text-gray-600" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
