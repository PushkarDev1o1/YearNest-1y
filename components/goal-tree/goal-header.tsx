'use client'

import Link from 'next/link'
import { memo } from 'react'
import { ArrowLeft, Bell, Check, List, TreeDeciduous } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Avatar, Logo } from '@/components/yearnest/site-header'

export type GoalViewMode = 'tree' | 'list'

const VIEWS: { value: GoalViewMode; label: string; Icon: typeof List }[] = [
  { value: 'tree', label: 'Tree View', Icon: TreeDeciduous },
  { value: 'list', label: 'List View', Icon: List },
]

function LeafMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-[15px]" aria-hidden>
      <path
        d="M21 3C11 3 4 7.5 4 15c0 2 .6 3.6 1.4 4.8C7 13.5 11 9.5 16 7c-4 3.2-7.4 7.4-9 13 1.3.7 2.8 1 4.4 1C18 21 21 13 21 3Z"
        fill="#5d7856"
      />
    </svg>
  )
}

export const GoalHeader = /*#__PURE__*/ memo(function GoalHeader({
  year,
  view,
  onViewChange,
}: {
  year: number
  view: GoalViewMode
  onViewChange: (view: GoalViewMode) => void
}) {
  return (
    <header className="relative z-30 border-b border-border bg-chrome">
      <div className="flex h-14 items-center justify-between gap-3 px-3 sm:px-6 lg:h-[59px] lg:pl-[31px] lg:pr-[35px]">
        <div className="flex min-w-0 items-center gap-4">
          <div className="hidden sm:block">
            <Logo />
          </div>
          <span aria-hidden className="hidden h-6 w-px bg-border sm:block" />
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-[15px]">
              <li>
                <Link
                  href="/"
                  className="flex items-center gap-1.5 rounded-full py-1.5 pl-2 pr-3 text-ink-soft transition-colors hover:bg-secondary hover:text-foreground"
                >
                  <ArrowLeft className="size-4" aria-hidden />
                  Forest
                </Link>
              </li>
              <li aria-hidden>
                <LeafMark />
              </li>
              <li aria-current="page" className="font-semibold text-foreground tabular-nums">
                {year}
              </li>
            </ol>
          </nav>
        </div>

        <div className="flex items-center gap-3 lg:gap-5">
          <div
            role="radiogroup"
            aria-label="Goal view"
            className="inline-flex h-9 items-center rounded-full bg-secondary p-[3px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]"
          >
            {VIEWS.map(({ value, label, Icon }) => {
              const selected = value === view
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  aria-label={label}
                  onClick={() => onViewChange(value)}
                  className={cn(
                    'flex h-full items-center gap-1.5 rounded-full px-3 text-[14px] leading-none transition-all duration-300',
                    selected ? 'bg-moss font-semibold text-chrome shadow-sm' : 'text-ink-soft hover:text-foreground',
                  )}
                >
                  {selected ? <Check className="size-3.5" aria-hidden /> : <Icon className="size-3.5" aria-hidden />}
                  <span className="hidden md:inline">{label}</span>
                </button>
              )
            })}
          </div>
          <span aria-hidden className="hidden h-6 w-px bg-border lg:block" />
          <button
            type="button"
            className="hidden text-ink-soft transition-colors hover:text-foreground sm:block"
            aria-label="Notifications"
          >
            <Bell className="size-[15px] stroke-[1.8]" aria-hidden />
          </button>
          <div className="hidden sm:block">
            <Avatar showName={false} />
          </div>
        </div>
      </div>
    </header>
  )
})
