'use client'

/**
 * TechNewsWidget — mock tech news feed card.
 * To connect a real feed:
 *  1. Use the Hacker News public API: https://hacker-news.firebaseio.com/v0/topstories.json
 *  2. Create /api/news route that fetches top 5 story IDs + their details
 *  3. Replace MOCK_NEWS with a useSWR fetch to that route
 */

import { motion } from 'framer-motion'
import { Rss, ExternalLink } from 'lucide-react'

const MOCK_NEWS = [
  { id: 1, title: 'OpenAI lanza GPT-5 con razonamiento mejorado', source: 'TechCrunch', ago: '2h' },
  { id: 2, title: 'Rust supera a Python en velocidad de adopción backend', source: 'HackerNews', ago: '4h' },
  { id: 3, title: 'Vercel presenta Edge Runtime v3 con latencia < 1ms', source: 'Vercel Blog', ago: '6h' },
  { id: 4, title: 'PostgreSQL 17 introduce vectores nativos para ML', source: 'DB-Engines', ago: '9h' },
]

export default function TechNewsWidget() {
  return (
    <div className="flex flex-col h-full p-5">
      <div className="flex items-center gap-2 mb-5">
        <div className="w-5 h-5 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center">
          <Rss className="w-3 h-3 text-orange-400" />
        </div>
        <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">
          Tech Feed
        </span>
        <span className="ml-auto text-[10px] font-mono text-orange-400/70 border border-orange-400/20 bg-orange-400/5 px-1.5 py-0.5 rounded">
          LIVE
        </span>
      </div>

      <ul className="flex flex-col gap-3 flex-1">
        {MOCK_NEWS.map((item, i) => (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="group flex items-start gap-3 cursor-pointer"
          >
            <span className="font-mono text-[10px] text-gray-700 mt-0.5 shrink-0 w-4">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-300 leading-snug group-hover:text-white transition-colors line-clamp-2">
                {item.title}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[10px] text-gray-600">{item.source}</span>
                <span className="text-[10px] text-gray-700">·</span>
                <span className="text-[10px] text-gray-600">{item.ago}</span>
              </div>
            </div>
            <ExternalLink className="w-3 h-3 text-gray-700 group-hover:text-neon-cyan transition-colors shrink-0 mt-0.5" />
          </motion.li>
        ))}
      </ul>

      <div className="mt-4 pt-4 border-t border-white/5">
        <p className="text-[10px] text-gray-700 font-mono text-center">
          Actualizado hace 2 min · Fuente: HN + RSS
        </p>
      </div>
    </div>
  )
}
