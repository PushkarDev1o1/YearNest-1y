import Link from 'next/link'
import { memo } from 'react'
import { cn } from '@/lib/utils'
import type { ForestYear } from '@/lib/years'

type YearMarkerProps = {
  data: ForestYear
  dimmed: boolean
  delay: number
}

/** Invisible link over a tree's crown so the tree itself opens its goal page.
 *  The year pill is the keyboard-accessible link; this one is pointer-only. */
export const TreeHotspot = /*#__PURE__*/ memo(function TreeHotspot({ data }: { data: ForestYear }) {
  const { left, top, width, height } = data.hotspot
  return (
    <Link
      href={`/goals/${data.goalId}`}
      tabIndex={-1}
      aria-hidden
      className="absolute rounded-[40%] focus:outline-none"
      style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
    />
  )
})

export const YearMarker = /*#__PURE__*/ memo(function YearMarker({ data, dimmed, delay }: YearMarkerProps) {
  const isPresent = data.phase === 'present'

  return (
    <div
      className="yn-rise absolute flex -translate-x-1/2 flex-col items-center"
      style={{ left: `${data.x}%`, top: `${data.pillTop}%`, animationDelay: `${delay}ms` }}
    >
      <Link
        href={`/goals/${data.goalId}`}
        aria-label={`Open the ${data.year} goal tree: ${data.caption}`}
        className={cn(
          'group flex flex-col items-center transition-all duration-500 ease-out',
          dimmed ? 'opacity-45 saturate-50' : 'opacity-100',
        )}
      >
        {isPresent ? (
          <span className="rounded-full bg-[rgba(253,250,232,0.75)] p-[2px] shadow-[0_2px_10px_rgba(110,120,70,0.18)] transition-transform duration-300 group-hover:-translate-y-0.5">
            <span className="flex h-[max(28px,2.75cqw)] items-center rounded-full bg-[rgba(232,229,196,0.55)] p-[max(2px,0.25cqw)]">
              <span className="flex h-full items-center gap-[0.75cqw] rounded-full border-[1.5px] border-[#a7ab90] bg-[#fbf9ec] pl-[1.15cqw] pr-[1.35cqw]">
                <svg viewBox="0 0 24 24" className="size-[max(13px,1.35cqw)]" aria-hidden>
                  <path d="M21 3C11 3 4 7.5 4 15c0 2 .6 3.6 1.4 4.8C7 13.5 11 9.5 16 7c-4 3.2-7.4 7.4-9 13 1.3.7 2.8 1 4.4 1C18 21 21 13 21 3Z" fill="#949e88" />
                </svg>
                <span className="text-[max(16px,1.62cqw)] font-bold leading-none tracking-[0.01em] text-foreground tabular-nums">
                  {data.year}
                </span>
              </span>
            </span>
          </span>
        ) : (
          <span className="flex h-[max(24px,2.6cqw)] items-center rounded-full border-[1.5px] border-pill-border bg-pill px-[1.15cqw] shadow-[0_1px_3px_rgba(90,95,50,0.12)] transition-transform duration-300 group-hover:-translate-y-0.5">
            <span className="text-[max(15px,1.5cqw)] font-bold leading-none tracking-[0.01em] text-foreground tabular-nums">
              {data.year}
            </span>
          </span>
        )}
        <span
          className={cn(
            'whitespace-nowrap text-[max(12px,1.22cqw)] leading-none text-[#4e5438]',
            isPresent ? 'mt-[0.75cqw]' : 'mt-[0.95cqw]',
          )}
        >
          {data.caption}
        </span>
      </Link>
    </div>
  )
})
