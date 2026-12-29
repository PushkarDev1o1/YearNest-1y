'use client'

import { Pencil, Trash2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { memo } from 'react'
import { RenameDialog, DeleteConfirmDialog } from './branch-dialogs'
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
        'yn-panel-in relative z-20 mx-3 mb-3 flex flex-col gap-5 rounded-[16px] border border-border bg-chrome p-5 shadow-[0_18px_40px_-18px_rgba(90,85,55,0.35)] md:mx-0 md:my-4',
        dock === 'right' ? 'md:origin-right' : 'md:origin-left',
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

type BranchActionsProps = {
  taskCount: number
  onRename: () => void
  onDelete: () => void
}

function BranchActions({ taskCount, onRename, onDelete }: BranchActionsProps) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onRename}
        className="flex h-9 flex-1 items-center justify-center gap-2 rounded-[9px] border border-border text-[14px] font-semibold text-foreground transition-colors hover:bg-secondary"
      >
        <Pencil className="size-4" aria-hidden />
        Edit branch
      </button>
      <button
        type="button"
        onClick={onDelete}
        className="flex h-9 flex-1 items-center justify-center gap-2 rounded-[9px] border border-border text-[14px] font-semibold text-foreground transition-colors hover:bg-secondary hover:text-destructive"
      >
        <Trash2 className="size-4" aria-hidden />
        Delete branch
      </button>
      <span className="sr-only">
        {taskCount === 0 ? 'This branch has no leaves.' : `This branch has ${taskCount} ${taskCount === 1 ? 'leaf' : 'leaves'}.`}
      </span>
    </div>
  )
}

export const BranchPanel = /*#__PURE__*/ memo(function BranchPanel({
  milestone,
  onToggleTask,
  onDeleteTask,
  onAddTask,
  onRename,
  onDelete,
  ...panel
}: PanelProps & {
  milestone: Milestone
  onToggleTask: (taskId: string) => void
  onDeleteTask: (taskId: string) => void
  onAddTask: (title: string) => void
  onRename: (title: string) => void
  onDelete: () => void
}) {
  const [editing, setEditing] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const done = milestone.tasks.filter((t) => t.done).length

  return (
    <>
      <PanelShell {...panel} eyebrow="Branch" title={milestone.title}>
        <ProgressBar value={milestoneProgress(milestone)} label={`${done} of ${milestone.tasks.length} leaves grown`} />
        {editing ? (
          <div className="flex flex-col gap-3">
            <AddItemForm
              label="Branch name"
              placeholder="e.g. Studio launch party"
              submitLabel="Save"
              onAdd={(title) => {
                onRename(title)
                setEditing(false)
              }}
              autoFocus
            />
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="self-start text-[14px] font-medium text-ink-soft transition-colors hover:text-foreground"
            >
              Cancel
            </button>
          </div>
        ) : (
          <>
            <TaskList milestone={milestone} onToggle={onToggleTask} onDelete={onDeleteTask} />
            <div className="mt-auto flex flex-col gap-3 border-t border-border pt-4">
              <BranchActions
                taskCount={milestone.tasks.length}
                onRename={() => setEditing(true)}
                onDelete={() => setConfirming(true)}
              />
              <AddItemForm label="New leaf" placeholder="e.g. Order more clay" submitLabel="Add" onAdd={onAddTask} />
            </div>
          </>
        )}
      </PanelShell>

      <RenameDialog
        open={editing}
        onOpenChange={(open) => {
          if (!open) setEditing(false)
        }}
        branchTitle={milestone.title}
        onConfirm={(title) => {
          onRename(title)
          setEditing(false)
        }}
      />
      <DeleteConfirmDialog
        open={confirming}
        onOpenChange={setConfirming}
        branchTitle={milestone.title}
        taskCount={milestone.tasks.length}
        onConfirm={() => onDelete()}
      />
    </>
  )
})

export const NewBranchPanel = /*#__PURE__*/ memo(function NewBranchPanel({ onAdd, ...panel }: PanelProps & { onAdd: (title: string) => void }) {
  return (
    <PanelShell {...panel} eyebrow="New milestone" title="Grow a branch">
      <p className="text-[15px] leading-relaxed text-muted-foreground">
        Branches are the milestones that carry your goal forward. Once it grows, add leaves for the small tasks.
      </p>
      <AddItemForm label="Branch name" placeholder="e.g. Studio launch party" submitLabel="Grow" onAdd={onAdd} autoFocus />
    </PanelShell>
  )
})