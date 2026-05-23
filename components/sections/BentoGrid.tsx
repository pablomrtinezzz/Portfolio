'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SpotifyWidget from '@/components/widgets/SpotifyWidget'
import TechNewsWidget from '@/components/widgets/TechNewsWidget'
import FiverrWidget from '@/components/widgets/FiverrWidget'
import { Github, ExternalLink, Code2, Database, Brain } from 'lucide-react'
import Link from 'next/link'

const skills = [
  { icon: Code2, label: 'Full-Stack', detail: 'Next.js · FastAPI · Node' },
  { icon: Database, label: 'Data Eng.', detail: 'SQL · Spark · Airflow' },
  { icon: Brain, label: 'ML / AI', detail: 'TF · PyTorch · HuggingFace' },
]

// Pre-generated deterministic contribution grid — avoids Math.random() to prevent hydration mismatch.
// Uses simple modular arithmetic so server and client always produce the same output.
const GRID_COLS = 7
const GRID_ROWS = 5
const GITHUB_GRID: string[][] = Array.from({ length: GRID_COLS }, (_, i) =>
  Array.from({ length: GRID_ROWS }, (_, j) => {
    const seed = (i * 13 + j * 7 + i * j * 3) % 20
    if (seed < 8) return 'rgba(255,255,255,0.05)'
    const opacity = 0.15 + (seed / 20) * 0.65
    return `rgba(0,212,255,${opacity.toFixed(2)})`
  }),
)

function GithubCard() {
  return (
    <Link
      href="https://github.com/pablomrtinezzz"
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col justify-between h-full p-5"
    >
      <div className="flex items-center justify-between">
        <Github className="w-7 h-7 text-white" />
        <ExternalLink className="w-4 h-4 text-gray-600 group-hover:text-neon-cyan transition-colors" />
      </div>
      <div>
        <div className="flex gap-1 mb-3">
          {GITHUB_GRID.map((col, i) => (
            <div key={i} className="flex flex-col gap-1">
              {col.map((color, j) => (
                <div
                  key={j}
                  className="w-2 h-2 rounded-sm"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          ))}
        </div>
        <p className="text-white font-bold text-sm group-hover:text-neon-cyan transition-colors">
          @pablomrtinezzz
        </p>
        <p className="text-gray-600 text-xs font-mono mt-0.5">Commits · PRs · Issues</p>
      </div>
    </Link>
  )
}

function SkillsCard() {
  return (
    <div className="flex flex-col justify-between h-full p-5">
      <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-4">Tech stack</p>
      <div className="flex flex-col gap-3">
        {skills.map(({ icon: Icon, label, detail }) => (
          <div key={label} className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-surface-2 border border-white/5 flex items-center justify-center">
              <Icon className="w-4 h-4 text-neon-cyan" />
            </div>
            <div>
              <p className="text-sm font-medium text-white leading-none">{label}</p>
              <p className="text-[11px] text-gray-600 font-mono">{detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] },
  }),
}

export default function BentoGrid() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section id="widgets" ref={ref} className="relative py-12 md:py-16">
      <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <p className="font-mono text-xs text-neon-cyan tracking-widest uppercase mb-3">— Lab</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white">
            Centro de control
          </h2>
        </motion.div>

        {/*
          BENTO LAYOUT (desktop):
          ┌──────────────┬────────────┬──────────┐
          │  Fiverr (lg) │  Spotify   │  GitHub  │
          │              ├────────────┤          │
          │              │ Tech News  │          │
          ├──────────────┴────────────┴──────────┤
          │             Skills                   │
          └──────────────────────────────────────┘
        */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Fiverr — spans 1 col, 2 rows */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            className="card-glass card-glass-hover rounded-2xl md:row-span-2 overflow-hidden"
          >
            <FiverrWidget />
          </motion.div>

          {/* Spotify */}
          <motion.div
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            className="card-glass card-glass-hover rounded-2xl overflow-hidden"
          >
            <SpotifyWidget />
          </motion.div>

          {/* GitHub — spans 2 rows */}
          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            className="card-glass card-glass-hover rounded-2xl overflow-hidden md:row-span-2"
          >
            <GithubCard />
          </motion.div>

          {/* Tech News */}
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            className="card-glass card-glass-hover rounded-2xl overflow-hidden"
          >
            <TechNewsWidget />
          </motion.div>

          {/* Skills — spans full width bottom */}
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            className="card-glass card-glass-hover rounded-2xl overflow-hidden md:col-span-3"
          >
            <SkillsCard />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
