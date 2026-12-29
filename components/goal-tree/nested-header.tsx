'use client'

import Link from 'next/link'
import { memo } from 'react'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Logo } from '@/components/yearnest/site-header'

export type NestedViewLevel = 'year' | 'month' | 'week' | 'day'

type NestedHeaderProps = {
  goalId: string
  year: number
  milestoneId: string
  monthName: string
  activeLevel: NestedViewLevel
  weekNumber?: number
  weekLabel?: string
  statusPill: string
  onSelectDayMode?: () => void
  onSelectWeekMode?: () => void
}

export const NestedHeader = /*#__PURE__*/ memo(function NestedHeader({
  goalId,
  year,
  milestoneId,
  monthName,
  activeLevel,
  weekNumber = 1,
  weekLabel,
  statusPill,
  onSelectDayMode,
  onSelectWeekMode,
}: NestedHeaderProps) {
  const yearHref = `/goals/${goalId}`
  const monthHref = `/goals/${goalId}/months/${milestoneId}`
  const weekHref = `/goals/${goalId}/months/${milestoneId}/weeks/${weekNumber}`
  const dayHref = `/goals/${goalId}/months/${milestoneId}/weeks/${weekNumber}?mode=daily`

  const segments: {
    key: NestedViewLevel
    label: string
    href: string
    onClick?: () => void
  }[] = [
    { key: 'year', label: 'Year', href: yearHref },
    { key: 'month', label: 'Month', href: monthHref },
    { key: 'week', label: 'Week', href: weekHref, onClick: onSelectWeekMode },
    { key: 'day', label: 'Day', href: dayHref, onClick: onSelectDayMode },
  ]

  return (
    <header className="relative z-30 border-b border-border/80 bg-[#f6f3e8]/90 backdrop-blur-sm">
      <div className="mx-auto flex min-h-14 max-w-[1440px] flex-wrap items-center justify-between gap-3 px-3 py-2 sm:px-6 lg:h-[64px] lg:flex-nowrap lg:px-8">
        {/* Left Breadcrumb Pill */}
        <nav
          aria-label="Breadcrumb"
          className="flex min-w-0 items-center gap-2 rounded-full border border-[#e3decb] bg-[#fbf9f2] px-3 py-1.5 shadow-[0_2px_10px_-4px_rgba(80,72,48,0.14)]"
        >
          <div className="shrink-0">
            <Logo />
          </div>
          <ChevronRight className="size-3.5 shrink-0 text-ink-soft/60" aria-hidden />
          <ol className="flex min-w-0 items-center gap-1.5 text-[14px]">
            <li>
              <Link
                href="/"
                className="rounded-full px-1.5 py-0.5 text-ink-soft transition-colors hover:bg-secondary hover:text-foreground"
              >
                Forest
              </Link>
            </li>
            <li aria-hidden className="text-ink-soft/45">
              /
            </li>
            <li>
              <Link
                href={yearHref}
                className="rounded-full px-1.5 py-0.5 text-ink-soft tabular-nums transition-colors hover:bg-secondary hover:text-foreground"
              >
                {year}
              </Link>
            </li>
            <li aria-hidden className="text-ink-soft/45">
              /
            </li>
            <li>
              {weekLabel ? (
                <Link
                  href={monthHref}
                  className="truncate rounded-full px-1.5 py-0.5 text-ink-soft transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {monthName}
                </Link>
              ) : (
                <span aria-current="page" className="truncate px-1.5 py-0.5 font-semibold text-foreground">
                  {monthName}
                </span>
              )}
            </li>
            {weekLabel && (
              <>
                <li aria-hidden className="text-ink-soft/45">
                  /
                </li>
                <li aria-current="page" className="truncate px-1.5 py-0.5 font-semibold text-foreground">
                  {weekLabel}
                </li>
              </>
            )}
          </ol>
        </nav>

        {/* Center Segmented View Switcher */}
        <nav
          aria-label="Hierarchy view"
          className="inline-flex h-9 items-center rounded-full border border-[#e3decb] bg-[#efece0] p-[3px] shadow-[inset_0_1px_2px_rgba(80,72,48,0.08)]"
        >
          {segments.map(({ key, label, href, onClick }) => {
            const active = activeLevel === key
            if (onClick && (activeLevel === 'week' || activeLevel === 'day') && (key === 'week' || key === 'day')) {
              return (
                <button
                  key={key}
                  type="button"
                  onClick={onClick}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'flex h-full items-center rounded-full px-3.5 text-[13px] font-medium transition-all duration-200',
                    active
                      ? 'bg-[#fbf9f2] font-semibold text-foreground shadow-sm'
                      : 'text-ink-soft hover:text-foreground',
                  )}
                >
                  {label}
                </button>
              )
            }
            return (
              <Link
                key={key}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex h-full items-center rounded-full px-3.5 text-[13px] font-medium transition-all duration-200',
                  active
                    ? 'bg-[#fbf9f2] font-semibold text-foreground shadow-sm'
                    : 'text-ink-soft hover:text-foreground',
                )}
              >
                {label}
              </Link>
            )
          })}
        </nav>

        {/* Right Context Pill */}
        <div className="hidden items-center gap-2 rounded-full border border-[#e3decb] bg-[#efece0]/80 px-3.5 py-1.5 text-[12.5px] font-medium text-ink-soft md:flex">
          <span>{statusPill}</span>
        </div>
      </div>
    </header>
  )
})
