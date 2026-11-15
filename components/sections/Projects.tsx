'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import { motion, useMotionValue, useMotionValueEvent, animate } from 'framer-motion'
import { ExternalLink, Lock, ChevronLeft, ChevronRight, FileText, Globe } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useInView } from 'framer-motion'
import { projects as rawProjects, type Project } from '@/lib/data'
import { StatusBadge, TechBadge } from '@/components/ui/Badge'
import { useLang } from '@/context/LanguageContext'
import translations from '@/lib/i18n'

const projects = rawProjects

// ─── Terminal mock ────────────────────────────────────────────────────────────

function TerminalMock({ gradient, lines }: { gradient: string; lines: readonly [string, string, string, string] }) {
  return (
    <>
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-80`} />
      <div className="absolute inset-0 flex flex-col p-4">
        <div className="flex gap-1.5 mb-3">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        </div>
        <div className="flex-1 rounded-lg border border-white/5 bg-black/30 backdrop-blur-sm p-3 font-mono text-[10px] text-green-400/70 leading-relaxed overflow-hidden">
          <p className="opacity-60">{'>'} {lines[0]}</p>
          <p>{'>'} {lines[1]} <span className="text-neon-cyan">[OK]</span></p>
          <p className="opacity-60">{'>'} {lines[2]}</p>
          <p>{'>'} {lines[3]}</p>
          <p className="opacity-40">{'>'} _</p>
        </div>
      </div>
    </>
  )
}

// ─── Image area ───────────────────────────────────────────────────────────────

function ImageArea({ project, index, terminalLines }: {
  project: Project
  index: number
  terminalLines: readonly [string, string, string, string]
}) {
  const [active, setActive] = useState(0)
  const [imgFailed, setImgFailed] = useState(false)

  const hasImages = project.images.length > 0
  const hasMultiple = project.images.length > 1
  const showReal = hasImages && !imgFailed

  const goTo = (i: number, e: React.MouseEvent) => {
    e.stopPropagation()
    setImgFailed(false)
    setActive(i)
  }
  const prev = (e: React.MouseEvent) =>
    goTo((active - 1 + project.images.length) % project.images.length, e)
  const next = (e: React.MouseEvent) =>
    goTo((active + 1) % project.images.length, e)

  return (
    <div className="relative md:w-[52%] min-h-[200px] md:min-h-full overflow-hidden bg-surface-2 shrink-0">
      {showReal ? (
        <>
          <Image
            key={project.images[active]}
            src={project.images[active]}
            alt={`${project.title} — screenshot ${active + 1}`}
            fill
            sizes="(max-width: 768px) 85vw, 374px"
            unoptimized
            className="object-contain"
            priority={index === 0}
            onError={() => setImgFailed(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

          {hasMultiple && (
            <>
              <button onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white hover:bg-black/70 transition-all" aria-label="Previous">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white hover:bg-black/70 transition-all" aria-label="Next">
                <ChevronRight className="w-4 h-4" />
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5">
                {project.images.map((_, i) => (
                  <button key={i} onClick={(e) => goTo(i, e)} aria-label={`Image ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? 'w-4 bg-neon-cyan' : 'w-1.5 bg-white/40 hover:bg-white/60'}`}
                  />
                ))}
              </div>
            </>
          )}
        </>
      ) : (
        <TerminalMock gradient={project.gradient} lines={terminalLines} />
      )}

      <div className="absolute top-3 right-3 z-10">
        <StatusBadge status={project.status} />
      </div>
      <div className="absolute bottom-3 left-3 z-10 font-mono text-xs text-white/25 select-none">
        {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
      </div>
    </div>
  )
}

// ─── Card ─────────────────────────────────────────────────────────────────────

function ProjectCard({ project, index, defaultPdf, liveLabel, terminalLines }: {
  project: Project
  index: number
  defaultPdf: string
  liveLabel: string
  terminalLines: readonly [string, string, string, string]
}) {
  const { lang } = useLang()

  const description = lang === 'en' ? (project.descriptionEn ?? project.description) : project.description
  const githubCopy = lang === 'en' ? (project.githubCopyEn ?? project.githubCopy) : project.githubCopy
  const pdfCopy = lang === 'en' ? (project.pdfCopyEn ?? project.pdfCopy ?? defaultPdf) : (project.pdfCopy ?? defaultPdf)

  return (
    <motion.article
      className="flex-none w-[min(85vw,720px)] card-glass rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing"
      style={{ pointerEvents: 'auto' }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
    >
      <div className="flex flex-col md:flex-row h-full min-h-[340px]">
        <ImageArea project={project} index={index} terminalLines={terminalLines} />

        <div className="flex-1 flex flex-col justify-between p-6 md:p-8">
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-3 tracking-tight">
              {project.title}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">{description}</p>
            <div className="flex flex-wrap gap-1.5 mb-6">
              {project.tech.map((t) => <TechBadge key={t} label={t} />)}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 font-mono text-xs font-semibold rounded-lg bg-neon-cyan text-black hover:brightness-110 transition-all duration-200 w-fit"
                onClick={(e) => e.stopPropagation()}
                draggable={false}
              >
                <Globe className="w-3 h-3" />
                <span>{liveLabel}</span>
              </a>
            )}

            <Link
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-5 py-3 font-mono text-xs rounded-lg border border-neon-cyan/30 text-neon-cyan hover:border-neon-cyan hover:bg-neon-cyan/5 transition-all duration-200 w-fit"
              onClick={(e) => e.stopPropagation()}
              draggable={false}
            >
              <Lock className="w-3 h-3 group-hover:hidden" />
              <ExternalLink className="w-3 h-3 hidden group-hover:block" />
              <span>{githubCopy}</span>
            </Link>

            {project.pdfUrl && (
              <a
                href={project.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-5 py-3 font-mono text-xs rounded-lg border border-violet-500/30 text-violet-400 hover:border-violet-400 hover:bg-violet-500/5 transition-all duration-200 w-fit"
                onClick={(e) => e.stopPropagation()}
                draggable={false}
              >
                <FileText className="w-3 h-3" />
                <span>{pdfCopy}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

export default function Projects() {
  const carouselRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-10%' })
  const x = useMotionValue(0)
  const { lang } = useLang()
  const tr = translations[lang].projects
  const wasDragging = useRef(false)

  const [leftConstraint, setLeftConstraint] = useState(-2000)
  const leftConstraintRef = useRef(-2000)
  const [activeIndex, setActiveIndex] = useState(0)
  /** Card the carousel is heading to (ahead of activeIndex while animating). */
  const targetIndex = useRef(0)

  /** Offset of each card relative to the first one. */
  const cardOffsets = useCallback(() => {
    const el = carouselRef.current
    if (!el) return [0]
    const cards = Array.from(el.querySelectorAll<HTMLElement>('article'))
    const first = cards[0]?.offsetLeft ?? 0
    return cards.map((c) => c.offsetLeft - first)
  }, [])

  const goTo = useCallback(
    (i: number) => {
      const offsets = cardOffsets()
      const index = Math.max(0, Math.min(offsets.length - 1, i))
      targetIndex.current = index
      const target = Math.min(0, Math.max(leftConstraintRef.current, -offsets[index]))
      animate(x, target, { type: 'spring', stiffness: 260, damping: 34 })
    },
    [cardOffsets, x]
  )

  // Keep the counter and arrows in sync however the carousel moved (drag, wheel, buttons)
  useMotionValueEvent(x, 'change', (v) => {
    const offsets = cardOffsets()
    let nearest = 0
    offsets.forEach((o, i) => {
      if (Math.abs(-v - o) < Math.abs(-v - offsets[nearest])) nearest = i
    })
    if (v <= leftConstraintRef.current + 4) nearest = offsets.length - 1
    setActiveIndex(nearest)
  })

  // Calculate real drag constraint from DOM after layout settles
  useEffect(() => {
    const el = carouselRef.current
    if (!el) return
    const update = () => {
      const overflow = el.scrollWidth - el.offsetWidth
      const next = -Math.max(0, overflow)
      setLeftConstraint(next)
      leftConstraintRef.current = next
      if (x.get() < next) x.set(next)
    }
    const t = setTimeout(update, 150)
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => { clearTimeout(t); ro.disconnect() }
  }, [x])

  // Horizontal trackpad/wheel scroll
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      e.preventDefault()
      x.set(Math.max(leftConstraintRef.current, Math.min(0, x.get() - e.deltaX)))
      // Keep the arrow buttons in step with wheel scrolling
      const offsets = Array.from(carouselRef.current?.querySelectorAll<HTMLElement>('article') ?? []).map(
        (c, _, all) => c.offsetLeft - (all[0]?.offsetLeft ?? 0)
      )
      let nearest = 0
      offsets.forEach((o, i) => {
        if (Math.abs(-x.get() - o) < Math.abs(-x.get() - offsets[nearest])) nearest = i
      })
      targetIndex.current = nearest
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [x])

  return (
    <section id="projects" ref={sectionRef} className="relative py-12 md:py-16 overflow-hidden">
      <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex items-end justify-between gap-4"
        >
          <div>
            <p className="font-mono text-xs text-neon-cyan tracking-widest uppercase mb-3">
              {tr.label}
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white">
              {tr.heading}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden lg:block text-xs text-gray-600 font-mono">{tr.scrollHint}</span>
            <span className="font-mono text-xs text-gray-500 tabular-nums" aria-live="polite">
              {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => goTo(targetIndex.current - 1)}
                disabled={activeIndex === 0}
                aria-label={tr.prev}
                className="w-10 h-10 rounded-full border border-white/10 text-gray-300 flex items-center justify-center hover:border-neon-cyan hover:text-neon-cyan transition-colors disabled:opacity-30 disabled:hover:border-white/10 disabled:hover:text-gray-300"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => goTo(targetIndex.current + 1)}
                disabled={activeIndex === projects.length - 1}
                aria-label={tr.next}
                className="w-10 h-10 rounded-full border border-white/10 text-gray-300 flex items-center justify-center hover:border-neon-cyan hover:text-neon-cyan transition-colors disabled:opacity-30 disabled:hover:border-white/10 disabled:hover:text-gray-300"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        ref={carouselRef}
        className="flex gap-6 px-6 md:px-[max(24px,calc((100vw-1280px)/2))] select-none outline-none focus-visible:ring-1 focus-visible:ring-neon-cyan/40 rounded-2xl"
        style={{ x, touchAction: 'pan-y' }}
        drag="x"
        dragConstraints={{ left: leftConstraint, right: 0 }}
        dragElastic={0.08}
        dragMomentum={false}
        whileTap={{ cursor: 'grabbing' }}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
        onDragStart={() => { wasDragging.current = true }}
        onDragEnd={(_, info) => {
          setTimeout(() => { wasDragging.current = false }, 100)
          // Settle on the nearest card in the direction of the swipe
          const projected = x.get() + info.velocity.x * 0.2
          const offsets = cardOffsets()
          let nearest = 0
          offsets.forEach((o, i) => {
            if (Math.abs(-projected - o) < Math.abs(-projected - offsets[nearest])) nearest = i
          })
          goTo(nearest)
        }}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={tr.heading}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); goTo(targetIndex.current + 1) }
          if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(targetIndex.current - 1) }
        }}
        onClickCapture={(e) => {
          if (wasDragging.current) e.stopPropagation()
        }}
      >
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={i}
            defaultPdf={tr.defaultPdf}
            liveLabel={tr.live}
            terminalLines={tr.terminal}
          />
        ))}
        <div className="flex-none w-6 md:w-[max(24px,calc((100vw-1280px)/2))]" />
      </motion.div>

      <div className="md:hidden flex justify-center mt-6">
        <span className="text-xs text-gray-600 font-mono">{tr.swipeHint}</span>
      </div>
    </section>
  )
}
