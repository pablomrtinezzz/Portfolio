'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLang } from '@/context/LanguageContext'
import translations from '@/lib/i18n'

const stack = [
  {
    label: 'Frontend',
    color: 'text-neon-cyan',
    border: 'border-neon-cyan/20',
    bg: 'bg-neon-cyan/5',
    items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'PWA'],
  },
  {
    label: 'Backend & APIs',
    color: 'text-blue-400',
    border: 'border-blue-400/20',
    bg: 'bg-blue-400/5',
    items: ['Node.js', 'FastAPI', 'REST API', 'Supabase', 'PostgreSQL'],
  },
  {
    label: 'Data Science & ML',
    color: 'text-violet-400',
    border: 'border-violet-400/20',
    bg: 'bg-violet-400/5',
    items: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'OpenCV', 'Computer Vision'],
  },
  {
    label: 'Herramientas',
    color: 'text-orange-400',
    border: 'border-orange-400/20',
    bg: 'bg-orange-400/5',
    items: ['Git', 'Docker', 'Vercel', 'IndexedDB', 'Linux'],
  },
]

export default function Stack() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const { lang } = useLang()
  const tr = translations[lang].stack

  return (
    <section id="stack" ref={ref} className="relative py-12 md:py-16 overflow-hidden">
      <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p className="font-mono text-xs text-neon-cyan tracking-widest uppercase mb-3">
            {tr.label}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white">
            {tr.heading}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stack.map(({ label, color, border, bg, items }, ci) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: ci * 0.1 }}
              className="card-glass rounded-2xl p-6 border border-white/5"
            >
              <p className={`font-mono text-xs uppercase tracking-widest mb-4 ${color}`}>
                {/* Translate only the Spanish label */}
                {label === 'Herramientas' ? tr.tools : label}
              </p>
              <div className="flex flex-wrap gap-2">
                {items.map((tech) => (
                  <span
                    key={tech}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono text-white/80 border ${border} ${bg}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
