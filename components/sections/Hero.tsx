'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Github, ChevronDown, Linkedin, Mail } from 'lucide-react'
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

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-void">
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

      <div className="absolute inset-0 pointer-events-none">
        <HeroScene />
      </div>

      <div className="absolute inset-0 bg-gradient-radial from-transparent via-void/60 to-void pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-void to-transparent pointer-events-none" />
      <div className="scanline pointer-events-none" />

      <motion.div
        className="relative z-10 max-w-6xl mx-auto px-6 pt-24 text-center"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Status chip */}
        <motion.div variants={item} className="flex justify-center mb-6">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 font-mono text-xs border border-neon-cyan/30 bg-neon-cyan/5 text-neon-cyan rounded-full backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse" />
            {tr.status}
          </span>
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
          {tr.subtitle}
          <br className="hidden md:block" />
          {tr.available}{' '}
          <span className="text-neon-cyan font-medium">{tr.global}</span>.
        </motion.p>

        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center items-center"
        >
          {/* Fiverr */}
          <Link
            href="https://www.fiverr.com/users/pmartinez_tech"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2 px-10 py-5 rounded-xl font-bold text-base text-void bg-neon-blue overflow-hidden transition-transform duration-200 hover:scale-105 animate-glow-pulse"
          >
            <span className="relative z-10">Fiverr</span>
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </Link>

          {/* Email / Gmail */}
          <a
            href="mailto:pablomrtinezzz@gmail.com"
            className="inline-flex items-center gap-2 px-10 py-5 font-mono text-base rounded-xl border border-emerald-400/30 text-emerald-400 hover:border-emerald-400 hover:bg-emerald-400/5 transition-all duration-200"
          >
            <Mail className="w-5 h-5" />
            <span>Email</span>
          </a>

          {/* GitHub */}
          <Link
            href="https://github.com/pablomrtinezzz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-10 py-5 font-mono text-base rounded-xl border border-neon-cyan/30 text-neon-cyan hover:border-neon-cyan hover:bg-neon-cyan/5 transition-all duration-200"
          >
            <Github className="w-5 h-5" />
            <span>GitHub</span>
          </Link>

          {/* LinkedIn */}
          <Link
            href="https://www.linkedin.com/in/pablomrtinezzz/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-10 py-5 font-mono text-base rounded-xl border border-blue-400/30 text-blue-400 hover:border-blue-400 hover:bg-blue-400/5 transition-all duration-200"
          >
            <Linkedin className="w-5 h-5" />
            <span>LinkedIn</span>
          </Link>
        </motion.div>

        <motion.div variants={item} className="mt-20 flex flex-col items-center gap-2">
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
