'use client'

import { Fragment } from 'react'
import { cn } from '@/lib/utils'
import { YEAR_FILTERS, type YearFilterValue } from '@/lib/years'

type YearFilterProps = {
  value: YearFilterValue
  onChange: (value: YearFilterValue) => void
  className?: string
}

export function YearFilter({ value, onChange, className }: YearFilterProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Filter years"
      className={cn(
        'inline-flex h-9 items-center rounded-[9px] bg-secondary p-[3px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_0_0_1px_rgba(250,247,236,0.9)]',
        className,
      )}
    >
      {YEAR_FILTERS.map((filter, i) => {
        const selected = filter.value === value
        const prevSelected = i > 0 && YEAR_FILTERS[i - 1].value === value
        return (
          <Fragment key={filter.value}>
            {i > 0 && (
              <span
                aria-hidden
                className={cn(
                  'h-3 w-px bg-[#d3cfc2] transition-opacity',
                  selected || prevSelected ? 'opacity-0' : 'opacity-100',
                )}
              />
            )}
            <button
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(filter.value)}
              className={cn(
                'h-full rounded-[7px] px-[10px] text-[13.5px] leading-none transition-all duration-300',
                selected
                  ? 'bg-[#f7f6f0] font-semibold text-foreground shadow-[0_1px_2px_rgba(60,58,40,0.12),0_0_0_0.5px_rgba(60,58,40,0.06)]'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {filter.label}
            </button>
          </Fragment>
        )
      })}
    </div>
  )
}
