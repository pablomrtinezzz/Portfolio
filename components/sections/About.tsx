'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { useLang } from '@/context/LanguageContext'
import translations from '@/lib/i18n'
import { CoverFlow } from '@/components/ui/CoverFlow'

const PHOTOS = [
  '/about/photo-1.webp',
  '/about/photo-2.webp',
  '/about/photo-3.webp',
  '/about/photo-4.webp',
  '/about/photo-5.webp',
  '/about/photo-6.webp',
  '/about/photo-7.webp',
]

function PhotoItem({ src, alt, w, h }: { src: string; alt: string; w: number; h: number }) {
  const [failed, setFailed] = useState(false)
  return (
    <div
      className="rounded-2xl overflow-hidden bg-surface-2 relative shadow-xl"
      style={{ width: w, height: h }}
    >
      {!failed ? (
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          className="object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 bg-surface-3 flex items-center justify-center">
          <span className="text-gray-700 font-mono text-xs">{alt}</span>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
    </div>
  )
}

export default function About() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const { lang } = useLang()
  const tr = translations[lang].about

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
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white">{tr.heading}</h2>
        </motion.div>

        {/* 4fr text / 5fr photos — gives photos more room */}
        <div className="grid grid-cols-1 lg:grid-cols-[4fr_5fr] gap-12 lg:gap-16 items-center">

          {/* Left — bio */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="space-y-5 text-gray-300 text-base leading-relaxed">
              {lang === 'es' ? (
                <>
                  <p>
                    Soy Pablo, estudiante de Ciencia e Ingeniería de Datos de Gran Canaria.
                  </p>
                  <p>
                    Me especializo en Ingeniería de Datos porque es la vía más directa para transformar información en impacto real. Mi enfoque es estratégico: construyo y automatizo para alcanzar metas tangibles. Mis objetivos están definidos: lograr independencia financiera, viajar a Japón y dar a mi familia el futuro y la libertad que quiero para ellos.
                  </p>
                  <p>
                    Lejos del ordenador, el ritmo cambia. Soy una persona común con sus aficiones: hago surf, desconecto con música, entreno. Ese contraste es lo que me permite mantener el enfoque cuando vuelvo a la pantalla.
                  </p>
                  <p className="text-gray-400 italic font-mono text-sm border-l-2 border-neon-cyan/30 pl-4 py-1">
                    Me centro en la ejecución. Prefiero que mis proyectos y resultados hablen por mí.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    I&apos;m Pablo, a Data Science and Engineering student from Gran Canaria.
                  </p>
                  <p>
                    I specialize in Data Engineering because it is the most direct path to turn information into real impact. My approach is strategic: I build and automate to achieve tangible goals. My goals are defined: achieve financial independence, travel to Japan, and give my family the future and freedom I want for them.
                  </p>
                  <p>
                    Away from the computer, the rhythm changes. I&apos;m an ordinary person with my hobbies: I surf, disconnect with music, workout. That contrast is what allows me to stay focused when I return to the screen.
                  </p>
                  <p className="text-gray-400 italic font-mono text-sm border-l-2 border-neon-cyan/30 pl-4 py-1">
                    I focus on execution. I prefer my projects and results to speak for themselves.
                  </p>
                </>
              )}
            </div>
          </motion.div>

          {/* Right — Cover Flow: tall portrait photos, only 25% of sides visible */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.25 }}
          >
            <CoverFlow
              count={PHOTOS.length}
              cardWidthRatio={0.63}
              sideScale={0.75}
              sideShowRatio={0.25}
              cardHeight={(w) => Math.round(w * 1.5)}
              autoPlayMs={4500}
              renderItem={(i, _isActive, w, h) => (
                <PhotoItem src={PHOTOS[i]} alt={`Photo ${i + 1}`} w={w} h={h} />
              )}
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
