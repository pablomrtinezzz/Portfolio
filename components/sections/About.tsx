'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Flame, Plane, Heart, GraduationCap, Waves, ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { useLang } from '@/context/LanguageContext'
import translations from '@/lib/i18n'

const PHOTOS = [
  '/about/photo-1.jpg',
  '/about/photo-2.jpg',
  '/about/photo-3.jpg',
  '/about/photo-4.jpg',
  '/about/photo-5.jpg',
  '/about/photo-6.jpg',
  '/about/photo-7.jpg',
]

function PhotoCarousel() {
  const [active, setActive] = useState(0)
  const [failed, setFailed] = useState<Record<number, boolean>>({})
  const total = PHOTOS.length

  const prev = () => setActive((a) => (a - 1 + total) % total)
  const next = () => setActive((a) => (a + 1) % total)

  return (
    <div className="relative w-full">
      {/* Main photo */}
      <div className="relative w-full aspect-[4/5] sm:aspect-[3/4] rounded-2xl overflow-hidden bg-surface-2">
        {!failed[active] ? (
          <Image
            key={active}
            src={PHOTOS[active]}
            alt={`Photo ${active + 1}`}
            fill
            unoptimized
            className="object-cover"
            onError={() => setFailed((f) => ({ ...f, [active]: true }))}
          />
        ) : (
          <div className="absolute inset-0 bg-surface-3 flex items-center justify-center">
            <span className="text-gray-700 font-mono text-xs">photo {active + 1}</span>
          </div>
        )}
        {/* Bottom gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
      </div>

      {/* Prev / Next buttons */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white/80 hover:text-white hover:bg-black/70 transition-all z-10"
        aria-label="Previous photo"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white/80 hover:text-white hover:bg-black/70 transition-all z-10"
        aria-label="Next photo"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dot indicators */}
      <div className="flex justify-center gap-1.5 mt-4">
        {PHOTOS.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            aria-label={`Go to photo ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? 'w-5 bg-neon-cyan' : 'w-1.5 bg-white/20 hover:bg-white/40'
              }`}
          />
        ))}
      </div>
    </div>
  )
}

export default function About() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const { lang } = useLang()
  const tr = translations[lang].about

  const highlights = [
    { icon: MapPin, label: 'Gran Canaria' },
    { icon: GraduationCap, label: tr.erasmus },
    { icon: Flame, label: 'Gym' },
    { icon: Waves, label: 'Surf' },
    { icon: Plane, label: tr.japan },
    { icon: Heart, label: 'Hip-Hop & R&B' },
  ]

  return (
    <section id="about" ref={ref} className="relative py-12 md:py-16 overflow-hidden">
      <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-cyan/3 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p className="font-mono text-xs text-neon-cyan tracking-widest uppercase mb-3">{tr.label}</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white">
            {tr.heading}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left column — bio text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="space-y-5 text-gray-300 text-base leading-relaxed">
              {lang === 'es' ? (
                <>
                  <p>
                    Hola, soy Pablo. De <span className="text-white font-medium">Gran Canaria</span>.
                    Soy alguien tranquilo que, el año pasado, decidió hacer las maletas en mitad de la carrera,
                    cruzó Europa y se plantó en Polonia con una mochila y la intención clara de no desperdiciar ni un segundo.
                  </p>
                  <p>
                    Estudio Ingeniería de Datos porque entiendo que es la herramienta más potente que tenemos
                    para transformar datos en realidades. No es solo vocación, es estrategia: tengo objetivos
                    muy claros. Quiero <span className="text-neon-cyan">viajar a Japón</span>, comprarle
                    a mis padres esa caravana para que recorran el mundo, construir mi propia familia y
                    alcanzar la <span className="text-neon-cyan">libertad financiera</span> necesaria para vivir sin ataduras.
                  </p>
                  <p>
                    Cuando cierro el editor de código, el ritmo cambia: me encontrarás entrenando en el gimnasio,
                    buscando una ola sobre la tabla o simplemente desconectando con música durante horas.
                    Ese equilibrio es el que mantiene mi mente afilada.
                  </p>
                  <p className="text-gray-400 italic font-mono text-sm border-l-2 border-neon-cyan/30 pl-4 py-1">
                    Tengo prisa, pero no demasiada. De momento, dejo que el trabajo hable por mí.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Hey, I&apos;m Pablo. From <span className="text-white font-medium">Gran Canaria</span>.
                    A calm person who, last year, decided to pack up mid-degree, crossed Europe, and landed in
                    Poland with a backpack and one clear intention: not to waste a single second.
                  </p>
                  <p>
                    I study Data Engineering because I see it as the most powerful tool we have to turn data
                    into reality. It&apos;s not just a passion — it&apos;s a strategy. My goals are crystal clear:
                    I want to <span className="text-neon-cyan">travel to Japan</span>, buy my parents that
                    campervan so they can explore the world, build my own family, and reach the{' '}
                    <span className="text-neon-cyan">financial freedom</span> to live without limits.
                  </p>
                  <p>
                    When I close the code editor, the rhythm shifts: you&apos;ll find me training at the gym,
                    chasing waves on a board, or just zoning out with music for hours. That balance is what
                    keeps my mind sharp.
                  </p>
                  <p className="text-gray-400 italic font-mono text-sm border-l-2 border-neon-cyan/30 pl-4 py-1">
                    I&apos;m in a hurry, but not too much of one. For now, I&apos;ll let the work speak for itself.
                  </p>
                </>
              )}
            </div>

            {/* Highlights list */}
            <div className="mt-10 flex flex-col gap-3">
              {highlights.map(({ icon: Icon, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-8 h-8 rounded-lg border border-neon-cyan/20 bg-neon-cyan/5 flex items-center justify-center shrink-0 group-hover:border-neon-cyan/40 transition-colors">
                    <Icon className="w-3.5 h-3.5 text-neon-cyan" />
                  </div>
                  <p className="text-sm font-medium text-white">{label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right column — photo carousel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.25 }}
          >
            <PhotoCarousel />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
