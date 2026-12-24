import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, GitMerge, Pause, Play } from 'lucide-react'
import { mergedSearchUrl, mergedTotal, prFeed } from '../data/openSource.js'

const VISIBLE_ROWS = 4
const EVERY_MS = 2800

// Terminal-style feed of merged PRs. Only runs while on screen, pauses on hover/focus
// and has a pause button since it moves for more than 5 seconds (WCAG 2.2.2).
export default function PRFeed() {
  const ref = useRef(null)
  const inView = useInView(ref)
  const reduceMotion = useReducedMotion()
  const [start, setStart] = useState(0)
  const [paused, setPaused] = useState(false) // the pause button
  const [holding, setHolding] = useState(false) // hover or keyboard focus

  const running = inView && !reduceMotion && !paused && !holding

  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => {
      if (!document.hidden) setStart((s) => (s + 1) % prFeed.length)
    }, EVERY_MS)
    return () => clearInterval(timer)
  }, [running])

  const rows = Array.from({ length: VISIBLE_ROWS }, (_, i) => prFeed[(start + i) % prFeed.length])

  return (
    <div
      ref={ref}
      onPointerEnter={() => setHolding(true)}
      onPointerLeave={() => setHolding(false)}
      onFocus={() => setHolding(true)}
      onBlur={() => setHolding(false)}
      className="relative rounded-[22px] border border-main/10 bg-card"
    >
      {/* Title bar */}
      <div className="flex items-center gap-3 border-b border-main/[0.07] px-4 py-3">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="size-2.5 rounded-full bg-[#28c840]/80" />
        </span>
        <p className="min-w-0 flex-1 truncate font-mono text-xs text-soft">
          ~/open-source <span className="text-main/25">—</span> git log --merged
        </p>
        {!reduceMotion && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            aria-label={paused ? 'Play the pull request feed' : 'Pause the pull request feed'}
            className="-my-2 grid size-11 place-items-center rounded-md text-soft transition-colors hover:bg-main/10 hover:text-main"
          >
            {paused ? <Play className="size-3.5" aria-hidden="true" /> : <Pause className="size-3.5" aria-hidden="true" />}
          </button>
        )}
      </div>

      {/* fixed height so the window doesn't resize as rows change */}
      <ol aria-label="Recently merged pull requests" className="relative h-[372px] overflow-hidden p-2">
        <AnimatePresence initial={false} mode="popLayout">
          {rows.map((pr) => (
            <motion.li
              key={pr.url}
              layout
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <a
                href={pr.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-[89px] rounded-xl px-3 py-3 transition-colors hover:bg-main/[0.04]"
              >
                <span className="flex items-center gap-2 text-xs">
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-merged/15 px-2 py-0.5 font-medium text-merged">
                    <GitMerge className="size-3" aria-hidden="true" /> Merged
                  </span>
                  <span className="truncate font-mono text-soft">{pr.repo}</span>
                  <span className="shrink-0 font-mono text-main/65">#{pr.number}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="ml-auto size-3.5 shrink-0 text-soft opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </span>
                <span className="mt-2 line-clamp-2 block text-[15px] leading-snug text-main">{pr.title}</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 border-t border-main/[0.07] px-5 py-1.5 text-sm">
        <p className="text-soft">
          <span className="font-semibold text-main">{mergedTotal}</span> pull requests merged
        </p>
        <a
          href={mergedSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1 font-medium text-accent hover:underline"
        >
          Check them on GitHub <ArrowUpRight className="size-3.5" aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </div>
  )
}
