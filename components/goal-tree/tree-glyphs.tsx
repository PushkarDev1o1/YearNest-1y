import { cn } from '@/lib/utils'
import { memo } from 'react'

/** Same leaf silhouette as the falling leaves on the Forest View. */
export const Leaf = /*#__PURE__*/ memo(({ done, className }: { done: boolean; className?: string }) => (
  <svg viewBox="0 0 20 12" className={cn('overflow-visible', className)} aria-hidden>
    <path
      d="M1 6 C5 0 14 0 19 6 C14 12 5 12 1 6 Z"
      fill={done ? '#8fa476' : 'rgba(251,249,245,0.9)'}
      stroke={done ? '#6f8a60' : '#a7ab90'}
      strokeWidth="1"
    />
    <path d="M1 6 H17" stroke={done ? '#5d7856' : '#b6ba9f'} strokeWidth="0.8" opacity="0.7" />
  </svg>
))

/** Circular completion ring used for the glowing branch nodes. */
const RING_R = 15
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_R

export const ProgressRing = /*#__PURE__*/ memo(({ value, className }: { value: number; className?: string }) => (
  <svg viewBox="0 0 36 36" className={cn('-rotate-90', className)} aria-hidden>
    <circle cx="18" cy="18" r={RING_R} fill="none" stroke="rgba(93,120,86,0.22)" strokeWidth="3" />
    <circle
      cx="18"
      cy="18"
      r={RING_R}
      fill="none"
      stroke="#5d7856"
      strokeWidth="3"
      strokeLinecap="round"
      strokeDasharray={RING_CIRCUMFERENCE}
      strokeDashoffset={RING_CIRCUMFERENCE * (1 - value / 100)}
      className="transition-[stroke-dashoffset] duration-700 ease-out"
    />
  </svg>
))
