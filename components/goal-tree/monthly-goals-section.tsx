'use client'

import { Check, Pencil, Plus, Sparkles, Trash2, X } from 'lucide-react'
import { memo, useId, useState } from 'react'
import { cn } from '@/lib/utils'
import { monthlyGoalsProgress, type Milestone, type MonthlyGoal } from '@/lib/goals'
import { ProgressRing } from './tree-glyphs'

type MonthlyGoalsSectionProps = {
  milestone: Milestone
  monthName: string
  onToggle: (monthlyGoalId: string) => void
  onDelete: (monthlyGoalId: string) => void
  onAdd: (title: string) => void
  onRename: (monthlyGoalId: string, title: string) => void
}

const MonthlyGoalItem = /*#__PURE__*/ memo(function MonthlyGoalItem({
  goal,
  onToggle,
  onDelete,
  onRename,
}: {
  goal: MonthlyGoal
  onToggle: () => void
  onDelete: () => void
  onRename: (title: string) => void
}) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(goal.title)

  return (
    <li className="yn-task-row flex items-center gap-3 rounded-xl border border-border/90 bg-chrome px-3.5 py-2.5 transition-colors hover:bg-secondary/60">
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={goal.done}
        aria-label={goal.done ? `Mark "${goal.title}" incomplete` : `Mark "${goal.title}" complete`}
        className={cn(
          'flex size-6 shrink-0 items-center justify-center rounded-full border transition-colors',
          goal.done ? 'border-moss bg-[#eef2e4]' : 'border-pill-border bg-pill hover:border-moss',
        )}
      >
        <svg
          viewBox="0 0 20 12"
          className="size-[14px]"
          aria-hidden
          fill={goal.done ? '#8fa476' : 'rgba(251,249,245,0.9)'}
          stroke={goal.done ? '#5d7856' : '#a7ab90'}
          strokeWidth="1"
        >
          <path d="M1 6 C5 0 14 0 19 6 C14 12 5 12 1 6 Z" />
          <path d="M1 6 H17" stroke={goal.done ? '#4e5438' : '#b6ba9f'} strokeWidth="0.8" opacity="0.7" />
        </svg>
      </button>

      {editing ? (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            const trimmed = draft.trim()
            if (trimmed) onRename(trimmed)
            setEditing(false)
          }}
          className="flex min-w-0 flex-1 items-center gap-2"
        >
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            maxLength={60}
            autoFocus
            aria-label="Edit monthly goal"
            className="h-8 min-w-0 flex-1 rounded-[8px] border border-sage bg-chrome px-2.5 text-[14px] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
          />
          <button
            type="submit"
            aria-label="Save goal"
            className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-moss text-chrome transition-opacity hover:brightness-110"
          >
            <Check className="size-3.5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => {
              setDraft(goal.title)
              setEditing(false)
            }}
            aria-label="Cancel editing"
            className="flex size-8 shrink-0 items-center justify-center rounded-[8px] text-ink-soft transition-colors hover:bg-secondary hover:text-foreground"
          >
            <X className="size-3.5" aria-hidden />
          </button>
        </form>
      ) : (
        <>
          <span
            className={cn(
              'min-w-0 flex-1 text-[15px] leading-snug transition-colors',
              goal.done ? 'text-muted-foreground line-through decoration-sage' : 'text-foreground',
            )}
          >
            {goal.title}
          </span>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => {
                setDraft(goal.title)
                setEditing(true)
              }}
              aria-label={`Edit ${goal.title}`}
              className="flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <Pencil className="size-3.5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={onDelete}
              aria-label={`Delete ${goal.title}`}
              className="flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-destructive"
            >
              <Trash2 className="size-3.5" aria-hidden />
            </button>
          </div>
        </>
      )}
    </li>
  )
})

export const MonthlyGoalsSection = /*#__PURE__*/ memo(function MonthlyGoalsSection({
  milestone,
  monthName,
  onToggle,
  onDelete,
  onAdd,
  onRename,
}: MonthlyGoalsSectionProps) {
  const [inputValue, setInputValue] = useState('')
  const inputId = useId()

  const goals = milestone.monthlyGoals ?? []
  const progress = monthlyGoalsProgress(milestone)
  const done = goals.filter((g) => g.done).length

  return (
    <section
      aria-labelledby="monthly-goals-heading"
      className="rounded-[20px] border border-[#ddd7c3] bg-[#fbf9f2]/95 p-5 shadow-[0_14px_34px_-18px_rgba(88,78,52,0.28)] sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/80 pb-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-moss">
            <Sparkles className="size-3.5" aria-hidden />
            <span>Monthly Goals</span>
          </div>
          <h2 id="monthly-goals-heading" className="font-serif text-[24px] font-semibold leading-tight text-foreground sm:text-[26px]">
            {monthName} Intentions
          </h2>
          <p className="text-[13px] text-ink-soft">
            {goals.length === 0
              ? 'Set high-level goals for this month, independent of your weekly tasks.'
              : `${done} of ${goals.length} ${goals.length === 1 ? 'goal' : 'goals'} completed`}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex size-14 shrink-0 items-center justify-center rounded-full bg-pill/80 shadow-inner">
            <ProgressRing value={progress} className="size-12" />
            <span className="absolute text-[12px] font-bold text-moss tabular-nums">{progress}%</span>
          </div>
        </div>
      </div>

      <ul className="mt-4 flex flex-col gap-2">
        {goals.map((goal) => (
          <MonthlyGoalItem
            key={goal.id}
            goal={goal}
            onToggle={() => onToggle(goal.id)}
            onDelete={() => onDelete(goal.id)}
            onRename={(title) => onRename(goal.id, title)}
          />
        ))}
        {goals.length === 0 && (
          <li className="rounded-xl border border-dashed border-pill-border bg-pill/35 px-4 py-5 text-center text-[14px] text-muted-foreground">
            No monthly goals yet. Add your first {monthName} intention below.
          </li>
        )}
      </ul>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          const title = inputValue.trim()
          if (!title) return
          onAdd(title)
          setInputValue('')
        }}
        className="mt-4 flex items-center gap-2"
      >
        <label htmlFor={inputId} className="sr-only">
          Add a monthly goal
        </label>
        <input
          id={inputId}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={`Add a ${monthName} goal...`}
          maxLength={60}
          className="h-10 min-w-0 flex-1 rounded-[10px] border border-input bg-chrome px-3.5 text-[14px] text-foreground placeholder:text-muted-foreground focus-visible:border-sage focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
        />
        <button
          type="submit"
          disabled={!inputValue.trim()}
          className="flex h-10 shrink-0 items-center gap-1.5 rounded-[10px] bg-moss px-4 text-[14px] font-semibold text-chrome transition-opacity hover:brightness-110 disabled:opacity-50"
        >
          <Plus className="size-4" aria-hidden />
          Add goal
        </button>
      </form>
    </section>
  )
})
