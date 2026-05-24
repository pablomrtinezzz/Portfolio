'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Music, Film, Newspaper, Music2 } from 'lucide-react'
import Image from 'next/image'
import { recommendations, type Album, type Movie, type Article } from '@/lib/data'
import { useLang } from '@/context/LanguageContext'
import translations from '@/lib/i18n'
import { CoverFlow } from '@/components/ui/CoverFlow'

// ─── Album card ───────────────────────────────────────────────────────────────

const ALBUM_GRADIENTS = [
  'from-yellow-900 to-gray-900', 'from-red-900 to-gray-900',
  'from-purple-900 to-gray-900', 'from-blue-900 to-gray-900',
  'from-green-900 to-gray-900', 'from-orange-900 to-gray-900',
  'from-pink-900 to-gray-900',  'from-teal-900 to-gray-900',
  'from-indigo-900 to-gray-900',
]

function AlbumCard({ title, artist, genre, cover, spotifyUrl, isActive = true, size = 144 }: Album & { isActive?: boolean; size?: number }) {
  const [imgFailed, setImgFailed] = useState(false)
  const href = spotifyUrl
    ?? `https://open.spotify.com/search/${encodeURIComponent(`${title} ${artist}`)}/albums`
  const fallback = ALBUM_GRADIENTS[title.length % ALBUM_GRADIENTS.length]
  const textMaxW = Math.round(size * 1.1)

  const inner = (
    <div style={{ width: size }}>
      <div
        className="rounded-xl overflow-hidden relative shadow-lg mb-2 bg-surface-2"
        style={{ width: size, height: size }}
      >
        {!imgFailed ? (
          <Image
            src={cover}
            alt={`Cover: ${title}`}
            fill
            sizes={`${size}px`}
            unoptimized
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className={`absolute inset-0 bg-gradient-to-br ${fallback} flex items-end p-3`}>
            <span className="text-xs text-white/40 font-mono line-clamp-2">{title}</span>
          </div>
        )}
        {isActive && (
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-200 flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-12 h-12 rounded-full bg-[#1DB954] flex items-center justify-center shadow-xl">
              <Music2 className="w-6 h-6 text-black" />
            </div>
          </div>
        )}
      </div>
      <p className="font-medium text-white truncate group-hover:text-neon-cyan transition-colors"
        style={{ fontSize: Math.max(11, Math.round(size * 0.09)), maxWidth: textMaxW }}>
        {title}
      </p>
      <p className="text-gray-500 truncate" style={{ fontSize: Math.max(10, Math.round(size * 0.08)), maxWidth: textMaxW }}>
        {artist}
      </p>
      <p className="text-gray-700 font-mono truncate" style={{ fontSize: Math.max(9, Math.round(size * 0.075)), maxWidth: textMaxW }}>
        {genre}
      </p>
    </div>
  )

  if (!isActive) {
    return <div className="group">{inner}</div>
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="group cursor-pointer">
      {inner}
    </a>
  )
}

// ─── Movie card ───────────────────────────────────────────────────────────────

const MOVIE_GRADIENTS = [
  'from-slate-800 to-slate-900', 'from-zinc-800 to-zinc-900',
  'from-stone-800 to-stone-900', 'from-gray-800 to-gray-900',
  'from-neutral-800 to-neutral-900', 'from-sky-900 to-slate-900',
  'from-violet-900 to-slate-900',
]

function MovieCard({ title, titleEn, year, genre, genreEn, cover, size = 112 }: Movie & { titleEn?: string; genreEn?: string; size?: number }) {
  const [imgFailed, setImgFailed] = useState(false)
  const { lang } = useLang()
  const fallback = MOVIE_GRADIENTS[title.length % MOVIE_GRADIENTS.length]
  const displayTitle = lang === 'en' ? (titleEn ?? title) : title
  const displayGenre = lang === 'en' ? (genreEn ?? genre) : genre
  const posterH = Math.round(size * 1.43)

  return (
    <div style={{ width: size }} className="select-none">
      <div
        className="rounded-xl overflow-hidden relative shadow-lg mb-2 bg-surface-2"
        style={{ width: size, height: posterH }}
      >
        {!imgFailed ? (
          <Image
            src={cover}
            alt={`Poster: ${displayTitle}`}
            fill
            sizes={`${size}px`}
            unoptimized
            className="object-cover"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className={`absolute inset-0 bg-gradient-to-b ${fallback} flex items-end p-2`}>
            <span className="text-[9px] text-white/40 font-mono line-clamp-3">{displayTitle}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 p-2 pointer-events-none">
          <p className="text-white/60 font-mono" style={{ fontSize: Math.max(9, Math.round(size * 0.085)) }}>{year}</p>
        </div>
      </div>
      <p className="font-medium text-white truncate" style={{ fontSize: Math.max(10, Math.round(size * 0.09)) }}>{displayTitle}</p>
      <p className="text-gray-600 font-mono truncate" style={{ fontSize: Math.max(9, Math.round(size * 0.08)) }}>{displayGenre}</p>
    </div>
  )
}

// ─── Article card ─────────────────────────────────────────────────────────────

function ArticleCard({ title, topic, topicEn, url }: Article & { topicEn?: string }) {
  const { lang } = useLang()
  const displayTopic = lang === 'en' ? (topicEn ?? topic) : topic
  const readLabel = translations[lang].picks.read

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex-none w-64 group cursor-pointer card-glass rounded-xl p-4 card-glass-hover border border-white/5 hover:border-neon-cyan/20 transition-all duration-200"
    >
      <p className="text-[10px] font-mono text-neon-cyan mb-2 uppercase tracking-wider">{displayTopic}</p>
      <p className="text-sm font-medium text-white leading-snug group-hover:text-neon-cyan transition-colors">{title}</p>
      <p className="text-[10px] text-gray-700 mt-3 font-mono group-hover:text-gray-500 transition-colors">{readLabel}</p>
    </a>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

export default function Recommendations() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const { lang } = useLang()
  const tr = translations[lang].picks

  const categories = [
    { id: 'albums' as const,   ...tr.albums,   icon: Music,     color: 'text-pink-400' },
    { id: 'movies' as const,   ...tr.movies,   icon: Film,      color: 'text-blue-400' },
    { id: 'articles' as const, ...tr.articles, icon: Newspaper, color: 'text-orange-400' },
  ]

  return (
    <section id="picks" ref={ref} className="relative py-12 md:py-16 overflow-hidden">
      <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />

      {/* Section heading — stays in container */}
      <motion.div
        className="max-w-7xl mx-auto px-6 mb-14"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <p className="font-mono text-xs text-neon-cyan tracking-widest uppercase mb-3">{tr.label}</p>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white">{tr.heading}</h2>
      </motion.div>

      <div className="flex flex-col gap-14">
        {categories.map(({ id, label, icon: Icon, color, description }, ci) => (
          <motion.div
            key={id}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: ci * 0.12 }}
          >
            {/* Category label — stays in container */}
            <div className="max-w-7xl mx-auto px-6 mb-6">
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${color}`} />
                <h3 className="text-lg font-bold text-white">{label}</h3>
                <span className="text-gray-600 text-sm hidden sm:inline">— {description}</span>
              </div>
            </div>

            {/* Albums — full-width Cover Flow */}
            {id === 'albums' && (
              <CoverFlow
                fill
                fillScale={0.55}
                count={recommendations.albums.length}
                cardHeight={(w) => w + 56}
                sideScale={0.82}
                renderItem={(i, isActive, w) => (
                  <AlbumCard {...recommendations.albums[i]} isActive={isActive} size={w} />
                )}
              />
            )}

            {/* Movies — full-width Cover Flow */}
            {id === 'movies' && (
              <CoverFlow
                fill
                fillScale={0.55}
                count={recommendations.movies.length}
                cardHeight={(w) => Math.round(w * 1.43) + 38}
                sideScale={0.82}
                renderItem={(i, _isActive, w) => (
                  <MovieCard {...recommendations.movies[i]} size={w} />
                )}
              />
            )}

            {/* Articles — plain horizontal scroll */}
            {id === 'articles' && (
              <div
                className="flex gap-3 overflow-x-auto pb-3 max-w-7xl mx-auto px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                style={{ touchAction: 'pan-x' }}
              >
                {recommendations.articles.map((item) => (
                  <ArticleCard key={item.title} {...item} />
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  )
}
