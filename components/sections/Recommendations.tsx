'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Music, Film, Newspaper, Music2 } from 'lucide-react'
import Image from 'next/image'
import { recommendations, type Album, type Movie, type Article } from '@/lib/data'
import { useLang } from '@/context/LanguageContext'
import translations from '@/lib/i18n'

function HorizontalScroll({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-3 -mx-6 px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {children}
    </div>
  )
}

const ALBUM_GRADIENTS = [
  'from-yellow-900 to-gray-900', 'from-red-900 to-gray-900',
  'from-purple-900 to-gray-900', 'from-blue-900 to-gray-900',
  'from-green-900 to-gray-900', 'from-orange-900 to-gray-900',
  'from-pink-900 to-gray-900',  'from-teal-900 to-gray-900',
  'from-indigo-900 to-gray-900',
]

function AlbumCard({ title, artist, genre, cover, spotifyUrl }: Album) {
  const [imgFailed, setImgFailed] = useState(false)
  const href = spotifyUrl
    ?? `https://open.spotify.com/search/${encodeURIComponent(`${title} ${artist}`)}/albums`
  const fallback = ALBUM_GRADIENTS[title.length % ALBUM_GRADIENTS.length]

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="flex-none w-36 group cursor-pointer">
      <div className="w-36 h-36 rounded-xl overflow-hidden relative shadow-lg mb-2 bg-surface-2">
        {!imgFailed ? (
          <Image src={cover} alt={`Cover: ${title}`} fill sizes="144px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            onError={() => setImgFailed(true)} />
        ) : (
          <div className={`absolute inset-0 bg-gradient-to-br ${fallback} flex items-end p-2`}>
            <span className="text-[9px] text-white/40 font-mono line-clamp-2">{title}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-200 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-9 h-9 rounded-full bg-[#1DB954] flex items-center justify-center shadow-lg">
            <Music2 className="w-4 h-4 text-black" />
          </div>
        </div>
      </div>
      <p className="text-xs font-medium text-white truncate group-hover:text-neon-cyan transition-colors">{title}</p>
      <p className="text-[11px] text-gray-500 truncate">{artist}</p>
      <p className="text-[10px] text-gray-700 font-mono truncate">{genre}</p>
    </a>
  )
}

const MOVIE_GRADIENTS = [
  'from-slate-800 to-slate-900', 'from-zinc-800 to-zinc-900',
  'from-stone-800 to-stone-900', 'from-gray-800 to-gray-900',
  'from-neutral-800 to-neutral-900', 'from-sky-900 to-slate-900',
  'from-violet-900 to-slate-900',
]

function MovieCard({ title, titleEn, year, genre, genreEn, cover }: Movie & { titleEn?: string; genreEn?: string }) {
  const [imgFailed, setImgFailed] = useState(false)
  const { lang } = useLang()
  const fallback = MOVIE_GRADIENTS[title.length % MOVIE_GRADIENTS.length]
  const displayTitle = lang === 'en' ? (titleEn ?? title) : title
  const displayGenre = lang === 'en' ? (genreEn ?? genre) : genre

  return (
    <div className="flex-none w-28 cursor-default select-none">
      <div className="w-28 h-40 rounded-xl overflow-hidden relative shadow-lg mb-2 bg-surface-2">
        {!imgFailed ? (
          <Image src={cover} alt={`Poster: ${displayTitle}`} fill sizes="112px"
            className="object-cover" onError={() => setImgFailed(true)} />
        ) : (
          <div className={`absolute inset-0 bg-gradient-to-b ${fallback} flex items-end p-2`}>
            <span className="text-[9px] text-white/40 font-mono line-clamp-3">{displayTitle}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 p-2 pointer-events-none">
          <p className="text-[10px] text-white/60 font-mono">{year}</p>
        </div>
      </div>
      <p className="text-xs font-medium text-white truncate">{displayTitle}</p>
      <p className="text-[11px] text-gray-600 font-mono truncate">{displayGenre}</p>
    </div>
  )
}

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
      <p className="text-[10px] text-gray-700 mt-3 font-mono group-hover:text-gray-500 transition-colors">
        {readLabel}
      </p>
    </a>
  )
}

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

        <div className="flex flex-col gap-14">
          {categories.map(({ id, label, icon: Icon, color, description }, ci) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: ci * 0.12 }}
            >
              <div className="flex items-center gap-3 mb-5">
                <Icon className={`w-4 h-4 ${color}`} />
                <h3 className="text-lg font-bold text-white">{label}</h3>
                <span className="text-gray-600 text-sm hidden sm:inline">— {description}</span>
              </div>

              <HorizontalScroll>
                {id === 'albums'   && recommendations.albums.map((item)   => <AlbumCard   key={item.title} {...item} />)}
                {id === 'movies'   && recommendations.movies.map((item)   => <MovieCard   key={item.title} {...item} />)}
                {id === 'articles' && recommendations.articles.map((item) => <ArticleCard key={item.title} {...item} />)}
              </HorizontalScroll>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
