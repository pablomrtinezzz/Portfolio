'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { Check, Copy, ExternalLink, Linkedin, Mail, MapPin } from 'lucide-react'
import { useLang } from '@/context/LanguageContext'
import translations from '@/lib/i18n'

const EMAIL = 'pablomrtinezzz@gmail.com'

export default function Contact() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const { lang } = useLang()
  const tr = translations[lang].contact
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <section id="contact" ref={ref} className="relative py-16 md:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-neon-cyan/5 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="relative max-w-3xl mx-auto px-6 text-center"
      >
        <p className="font-mono text-xs text-neon-cyan tracking-widest uppercase mb-3">{tr.label}</p>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white">{tr.heading}</h2>
        <p className="mt-5 text-gray-400 text-lg leading-relaxed">{tr.body}</p>
        <p className="mt-3 flex items-center justify-center gap-1.5 font-mono text-xs text-gray-500">
          <MapPin className="w-3.5 h-3.5" /> {tr.location}
        </p>

        {/* Email: write or copy */}
        <div className="mt-10 inline-flex flex-col sm:flex-row items-stretch rounded-xl border border-neon-cyan/30 bg-surface/60 backdrop-blur-sm overflow-hidden">
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-4 font-mono text-sm text-white hover:bg-neon-cyan/5 transition-colors"
          >
            <Mail className="w-4 h-4 text-neon-cyan" />
            {EMAIL}
          </a>
          <button
            onClick={copyEmail}
            className="inline-flex items-center justify-center gap-2 px-5 py-4 font-mono text-xs border-t sm:border-t-0 sm:border-l border-neon-cyan/30 text-neon-cyan hover:bg-neon-cyan/10 transition-colors"
            aria-live="polite"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? tr.copied : tr.copy}
          </button>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="https://www.fiverr.com/users/pmartinez_tech"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-void bg-neon-blue hover:brightness-110 transition-all"
          >
            <ExternalLink className="w-4 h-4" />
            {tr.fiverr}
          </Link>
          <Link
            href="https://www.linkedin.com/in/pablomrtinezzz/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-mono text-sm border border-blue-400/30 text-blue-400 hover:border-blue-400 hover:bg-blue-400/5 transition-all"
          >
            <Linkedin className="w-4 h-4" />
            LinkedIn
          </Link>
        </div>
      </motion.div>
    </section>
  )
}
