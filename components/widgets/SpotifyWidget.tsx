'use client'

/**
 * SpotifyWidget — mock "Now Playing" card.
 * To connect the real Spotify API:
 *  1. Create a Spotify app at developer.spotify.com
 *  2. Set up the OAuth flow with the "currently-playing" scope
 *  3. Create an API route at /api/spotify/now-playing that proxies the response
 *  4. Replace the static data below with a useSWR fetch to that route
 */

import { motion } from 'framer-motion'
import { Music2, Volume2 } from 'lucide-react'
import { useLang } from '@/context/LanguageContext'
import translations from '@/lib/i18n'

const MOCK_TRACK = {
  title: 'HUMBLE.',
  artist: 'Kendrick Lamar',
  album: 'DAMN.',
  progress: 65,
  duration: '3:15',
  current: '2:07',
}

export default function SpotifyWidget() {
  const { lang } = useLang()
  const { nowPlaying } = translations[lang].spotify

  return (
    <div className="flex flex-col h-full p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-[#1DB954] flex items-center justify-center">
            <Music2 className="w-3 h-3 text-black" />
          </div>
          <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">
            {nowPlaying}
          </span>
        </div>
        <motion.div
          className="flex gap-0.5 items-end h-4"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          {[3, 5, 4, 6, 3].map((h, i) => (
            <motion.span
              key={i}
              className="w-0.5 bg-[#1DB954] rounded-full"
              style={{ height: `${h * 3}px` }}
              animate={{ height: [`${h * 2}px`, `${h * 4}px`, `${h * 2}px`] }}
              transition={{ duration: 0.6 + i * 0.1, repeat: Infinity, delay: i * 0.1 }}
            />
          ))}
        </motion.div>
      </div>

      {/* Album art mock */}
      <div className="relative w-full aspect-square rounded-xl overflow-hidden mb-4 bg-gradient-to-br from-red-900 via-gray-900 to-black">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-4xl font-bold text-white/10 select-none tracking-tighter">DAMN.</div>
        </div>
        {/* Vinyl groove effect */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {[40, 60, 80, 100, 120].map((size) => (
            <div
              key={size}
              className="absolute rounded-full border border-white/5"
              style={{ width: size, height: size }}
            />
          ))}
        </div>
      </div>

      {/* Track info */}
      <div className="mb-4">
        <p className="font-bold text-white text-sm truncate">{MOCK_TRACK.title}</p>
        <p className="text-gray-500 text-xs truncate">{MOCK_TRACK.artist} · {MOCK_TRACK.album}</p>
      </div>

      {/* Progress bar */}
      <div className="mt-auto">
        <div className="h-1 bg-white/10 rounded-full overflow-hidden mb-1.5">
          <motion.div
            className="h-full bg-[#1DB954] rounded-full"
            initial={{ width: `${MOCK_TRACK.progress}%` }}
            animate={{ width: '100%' }}
            transition={{ duration: 60, ease: 'linear', repeat: Infinity }}
          />
        </div>
        <div className="flex justify-between text-[10px] text-gray-600 font-mono">
          <span>{MOCK_TRACK.current}</span>
          <span>{MOCK_TRACK.duration}</span>
        </div>
      </div>
    </div>
  )
}
