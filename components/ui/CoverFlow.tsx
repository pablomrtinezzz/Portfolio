'use client'

import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface CoverFlowProps {
  count: number
  /**
   * fill=true → cardWidth auto-computed so the 3 cards fill the container edge-to-edge.
   * Requires no explicit cardWidth.
   */
  fill?: boolean
  /**
   * Only used with fill=true. Scales down the effective container width so cards are
   * slightly smaller than edge-to-edge. E.g. 0.82 = 18% smaller. Default 1.0.
   */
  fillScale?: number
  /** Used when fill=false. If omitted, defaults to containerW * cardWidthRatio. */
  cardWidth?: number
  /**
   * Only used when fill=false and no explicit cardWidth.
   * cardWidth = containerW * cardWidthRatio. Default 0.55.
   */
  cardWidthRatio?: number
  /** Fixed number or function of computed cardWidth → returns card height. */
  cardHeight: number | ((w: number) => number)
  sideScale?: number
  gap?: number
  /**
   * Only used when fill=false.
   * Fraction (0–1) of each side card that is visible at the container edge.
   * 0.25 = only 25% peeking in. Default when omitted: gap-based layout.
   */
  sideShowRatio?: number
  autoPlayMs?: number
  renderItem: (index: number, isActive: boolean, cardWidth: number, cardHeight: number) => React.ReactNode
}

export function CoverFlow({
  count,
  fill = false,
  fillScale = 1.0,
  cardWidth: fixedCardWidth,
  cardWidthRatio = 0.55,
  cardHeight: cardHeightProp,
  sideScale = 0.82,
  gap = 16,
  sideShowRatio,
  autoPlayMs = 4500,
  renderItem,
}: CoverFlowProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [containerW, setContainerW] = useState(0)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const startX = useRef(0)
  const didDrag = useRef(false)
  const n = count

  // Measure container synchronously before first paint, then track resizes
  useLayoutEffect(() => {
    if (containerRef.current) setContainerW(containerRef.current.offsetWidth)
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const ro = new ResizeObserver(() => setContainerW(el.offsetWidth))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const navigate = (dir: number) => {
    setActive(a => ((a + dir + n) % n))
    setPaused(true)
  }

  useEffect(() => {
    if (containerW === 0) return
    if (paused) {
      const t = setTimeout(() => setPaused(false), 6000)
      return () => clearTimeout(t)
    }
    const id = setInterval(() => setActive(a => (a + 1) % n), autoPlayMs)
    return () => clearInterval(id)
  }, [paused, n, autoPlayMs, containerW])

  const cw = containerW || 800

  // Compute card pixel width
  const cardWidth = fill
    ? Math.floor((cw * fillScale - 2 * gap) / (1 + 2 * sideScale))
    : (fixedCardWidth != null ? fixedCardWidth : Math.floor(cw * cardWidthRatio))

  const sideCardW = Math.round(cardWidth * sideScale)

  // Offset from active center to side card center
  const OFFSET = sideShowRatio != null
    ? Math.round(cw / 2 + sideCardW * (0.5 - sideShowRatio))
    : Math.round(cardWidth / 2 + gap + sideCardW / 2)

  const cardHeight = typeof cardHeightProp === 'function' ? cardHeightProp(cardWidth) : cardHeightProp
  const containerH = cardHeight + 28

  return (
    <div ref={containerRef} className="flex flex-col items-center gap-4 select-none w-full">
      {containerW > 0 && (
        <>
          <div
            className="relative w-full overflow-hidden"
            style={{ height: containerH, touchAction: 'pan-y' }}
            onPointerDown={(e) => { startX.current = e.clientX; didDrag.current = false }}
            onPointerMove={(e) => { if (Math.abs(e.clientX - startX.current) > 6) didDrag.current = true }}
            onPointerUp={(e) => {
              if (!didDrag.current) return
              const dx = e.clientX - startX.current
              if (dx < -40) navigate(1)
              else if (dx > 40) navigate(-1)
            }}
          >
            {/* Left arrow */}
            <button
              className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/60 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-black/80 transition-all"
              onClick={() => navigate(-1)}
              aria-label="Previous"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: n }, (_, i) => {
              const raw = i - active
              let dist = raw
              if (dist > n / 2) dist -= n
              if (dist < -n / 2) dist += n

              const isCenter = dist === 0
              const visible = Math.abs(dist) <= 1

              return (
                <motion.div
                  key={i}
                  className="absolute"
                  style={{
                    left: '50%',
                    top: '50%',
                    marginLeft: -cardWidth / 2,
                    marginTop: -cardHeight / 2,
                    filter: isCenter ? 'none' : 'blur(2.5px)',
                    transition: 'filter 0.35s ease',
                    cursor: visible && !isCenter ? 'pointer' : 'default',
                    pointerEvents: visible ? 'auto' : 'none',
                    zIndex: isCenter ? 10 : 5,
                  }}
                  animate={{
                    x: dist * OFFSET,
                    scale: isCenter ? 1 : (visible ? sideScale : sideScale * 0.9),
                    opacity: isCenter ? 1 : (visible ? 0.45 : 0),
                  }}
                  transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                  onClick={() => {
                    if (didDrag.current) return
                    if (dist === -1) navigate(-1)
                    else if (dist === 1) navigate(1)
                  }}
                >
                  {renderItem(i, isCenter, cardWidth, cardHeight)}
                </motion.div>
              )
            })}

            {/* Right arrow */}
            <button
              className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/60 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-black/80 transition-all"
              onClick={() => navigate(1)}
              aria-label="Next"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Dot indicators */}
          <div className="flex gap-1.5">
            {Array.from({ length: n }, (_, i) => (
              <button
                key={i}
                onClick={() => { setActive(i); setPaused(true) }}
                aria-label={`Item ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === active ? 'w-5 bg-neon-cyan' : 'w-1.5 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
