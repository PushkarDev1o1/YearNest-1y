'use client'

import { Plus, X } from 'lucide-react'
import { memo, useId, useState } from 'react'
import { cn } from '@/lib/utils'
import type { Milestone } from '@/lib/goals'
import { Leaf } from './tree-glyphs'

export const TaskList = /*#__PURE__*/ memo(function TaskList({
  milestone,
  onToggle,
  onDelete,
}: {
  milestone: Milestone
  onToggle: (taskId: string) => void
  onDelete: (taskId: string) => void
}) {
  if (milestone.tasks.length === 0) {
    return <p className="py-2 text-[14px] leading-relaxed text-muted-foreground">No leaves yet. Add the first small task below.</p>
  }

  return (
    <ul className="flex flex-col gap-1">
      {milestone.tasks.map((task) => (
        <li key={task.id} className="yn-task-row flex items-center rounded-lg pr-1 transition-colors hover:bg-secondary">
          <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-lg px-2 py-2">
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => onToggle(task.id)}
              className="peer sr-only"
            />
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-pill-border bg-pill peer-focus-visible:ring-2 peer-focus-visible:ring-ring">
              <Leaf done={task.done} className="w-[14px]" />
            </span>
            <span
              className={cn(
                'text-[15px] leading-snug transition-colors',
                task.done ? 'text-muted-foreground line-through decoration-sage' : 'text-foreground',
              )}
            >
              {task.title}
            </span>
          </label>
          <button
            type="button"
            onClick={() => onDelete(task.id)}
            aria-label={`Delete ${task.title}`}
            className="yn-task-delete flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:size-6"
          >
            <X className="size-3.5" aria-hidden />
          </button>
        </li>
      ))}
    </ul>
  )
})

export function AddItemForm({
  label,
  placeholder,
  submitLabel,
  onAdd,
  autoFocus,
}: {
  label: string
  placeholder: string
  submitLabel: string
  onAdd: (title: string) => void
  autoFocus?: boolean
}) {
  const [value, setValue] = useState('')
  const id = useId()

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        const title = value.trim()
        if (!title) return
        onAdd(title.slice(0, 60))
        setValue('')
      }}
      className="flex flex-col gap-2"
    >
      <label htmlFor={id} className="text-[13px] font-semibold text-ink-soft">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <input
          id={id}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          maxLength={60}
          autoFocus={autoFocus}
          className="h-10 min-w-0 flex-1 rounded-[9px] border border-input bg-chrome px-3 text-[15px] text-foreground placeholder:text-muted-foreground focus-visible:border-sage focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
        />
        <button
          type="submit"
          disabled={!value.trim()}
          className="flex h-10 shrink-0 items-center gap-1.5 rounded-[9px] bg-moss px-3.5 text-[14px] font-semibold text-chrome transition-opacity hover:brightness-110 disabled:opacity-50"
        >
          <Plus className="size-4" aria-hidden />
          {submitLabel}
        </button>
      </div>
    </form>
  )
}

export const ProgressBar = /*#__PURE__*/ memo(function ProgressBar({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between text-[13px] text-ink-soft">
        <span>{label}</span>
        <span className="font-bold text-moss tabular-nums">{value}%</span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
        className="h-2 overflow-hidden rounded-full bg-secondary"
      >
        <div className="h-full rounded-full bg-moss transition-[width] duration-700 ease-out" style={{ width: `${value}%` }} />
      </div>
    </div>
  )
})
