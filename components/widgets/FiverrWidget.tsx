'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Star, Zap, BarChart2, Globe } from 'lucide-react'
import { useLang } from '@/context/LanguageContext'
import translations from '@/lib/i18n'

const ICONS = [BarChart2, Globe, Zap]

export default function FiverrWidget() {
  const { lang } = useLang()
  const tr = translations[lang].fiverr
  const services = tr.services.map((s, i) => ({ icon: ICONS[i], ...s }))

  return (
    <div className="relative flex flex-col h-full p-6 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-neon-cyan/5 rounded-full blur-3xl pointer-events-none" />

      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
            <span className="text-xs font-mono text-neon-cyan tracking-widest uppercase">
              {tr.available}
            </span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight">
            {tr.heading}
          </h3>
          <p className="text-gray-500 text-sm mt-1">Freelance · Fiverr · Global</p>
        </div>

        <div className="flex items-center gap-1 bg-yellow-500/10 border border-yellow-500/20 rounded-lg px-2 py-1">
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          <span className="text-xs font-bold text-yellow-400">5.0</span>
        </div>
      </div>

      <ul className="flex flex-col gap-3 mb-6">
        {services.map(({ icon: Icon, label, description }) => (
          <li key={label} className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-lg bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center shrink-0 mt-0.5">
              <Icon className="w-3.5 h-3.5 text-neon-cyan" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">{label}</p>
              <p className="text-xs text-gray-500">{description}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-auto">
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Link
            href="https://www.fiverr.com/users/pmartinez_tech"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-neon-cyan text-void font-bold text-sm tracking-wide transition-all duration-200 hover:shadow-[0_0_25px_rgba(0,245,212,0.3)]"
          >
            {tr.cta}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
