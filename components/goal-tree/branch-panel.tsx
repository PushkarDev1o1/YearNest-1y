'use client'

import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'
import { milestoneProgress, type Milestone } from '@/lib/goals'
import { AddItemForm, ProgressBar, TaskList } from './task-list'

type PanelProps = {
  /** Which side of the scene the panel docks to on md+ screens */
  dock: 'left' | 'right'
  onClose: () => void
}

function PanelShell({
  dock,
  onClose,
  eyebrow,
  title,
  children,
}: PanelProps & { eyebrow: string; title: string; children: React.ReactNode }) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [title, onClose])

  return (
    <aside
      aria-labelledby="branch-panel-title"
      className={cn(
        'yn-panel-in relative z-20 mx-3 mb-3 flex flex-col gap-5 rounded-[16px] border border-border bg-chrome p-5 shadow-[0_18px_40px_-18px_rgba(90,85,55,0.35)] md:absolute md:inset-y-4 md:mx-0 md:mb-0 md:w-[340px] md:overflow-y-auto',
        dock === 'right' ? 'md:right-4' : 'md:left-4',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-sage">{eyebrow}</span>
          <h2
            id="branch-panel-title"
            ref={headingRef}
            tabIndex={-1}
            className="text-balance font-serif text-[26px] font-semibold leading-tight text-foreground focus:outline-none"
          >
            {title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close panel"
          className="flex size-8 shrink-0 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-secondary hover:text-foreground"
        >
          <X className="size-4" aria-hidden />
        </button>
      </div>
      {children}
    </aside>
  )
}

export function BranchPanel({
  milestone,
  onToggleTask,
  onAddTask,
  ...panel
}: PanelProps & {
  milestone: Milestone
  onToggleTask: (taskId: string) => void
  onAddTask: (title: string) => void
}) {
  const done = milestone.tasks.filter((t) => t.done).length
  return (
    <PanelShell {...panel} eyebrow="Branch" title={milestone.title}>
      <ProgressBar value={milestoneProgress(milestone)} label={`${done} of ${milestone.tasks.length} leaves grown`} />
      <TaskList milestone={milestone} onToggle={onToggleTask} />
      <div className="mt-auto border-t border-border pt-4">
        <AddItemForm label="New leaf" placeholder="e.g. Order more clay" submitLabel="Add" onAdd={onAddTask} />
      </div>
    </PanelShell>
  )
}

export function NewBranchPanel({ onAdd, ...panel }: PanelProps & { onAdd: (title: string) => void }) {
  return (
    <PanelShell {...panel} eyebrow="New milestone" title="Grow a branch">
      <p className="text-[15px] leading-relaxed text-muted-foreground">
        Branches are the milestones that carry your goal forward. Once it grows, add leaves for the small tasks.
      </p>
      <AddItemForm label="Branch name" placeholder="e.g. Studio launch party" submitLabel="Grow" onAdd={onAdd} autoFocus />
    </PanelShell>
  )
}
