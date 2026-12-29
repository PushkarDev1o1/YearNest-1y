import Link from 'next/link'
import { memo } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export type GoalLink = { id: string; year: number; title: string }

function PagerArrow({ goal, direction }: { goal?: GoalLink; direction: 'prev' | 'next' }) {
  const Icon = direction === 'prev' ? ChevronLeft : ChevronRight
  const base = 'flex size-9 items-center justify-center rounded-full transition-colors'
  if (!goal) {
    return (
      <span className={cn(base, 'text-border')} aria-hidden>
        <Icon className="size-5" />
      </span>
    )
  }
  return (
    <Link
      href={`/goals/${goal.id}`}
      aria-label={`${direction === 'prev' ? 'Previous' : 'Next'} tree: ${goal.year}, ${goal.title}`}
      className={cn(base, 'text-ink-soft hover:bg-secondary hover:text-foreground')}
    >
      <Icon className="size-5" aria-hidden />
    </Link>
  )
}

export const GoalPager = /*#__PURE__*/ memo(function GoalPager({
  goals,
  currentId,
  hint,
}: {
  goals: GoalLink[]
  currentId: string
  hint: string
}) {
  const index = goals.findIndex((g) => g.id === currentId)

  return (
    <nav aria-label="Goal trees" className="flex flex-col items-center gap-2 px-4 pb-5 pt-2">
      <div className="flex items-center gap-3">
        <PagerArrow goal={goals[index - 1]} direction="prev" />
        <p className="text-center text-[15px] italic text-ink-soft">{hint}</p>
        <PagerArrow goal={goals[index + 1]} direction="next" />
      </div>
      <ol className="flex items-center gap-1.5">
        {goals.map((goal) => {
          const active = goal.id === currentId
          return (
            <li key={goal.id}>
              <Link
                href={`/goals/${goal.id}`}
                aria-label={`${goal.year}: ${goal.title}`}
                aria-current={active ? 'page' : undefined}
                className="flex h-5 items-center"
              >
                <span
                  className={cn(
                    'block h-[4px] rounded-full transition-all duration-300',
                    active ? 'w-9 bg-moss' : 'w-6 bg-border hover:bg-pill-border',
                  )}
                />
              </Link>
            </li>
          )
        })}
      </ol>
    </nav>
  )
})
