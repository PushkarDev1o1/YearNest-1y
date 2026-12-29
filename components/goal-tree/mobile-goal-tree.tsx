'use client'

import Image from 'next/image'
import { ChevronDown, Pencil, Plus, Trash2 } from 'lucide-react'
import { memo, useCallback, useState } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'
import { goalProgress, milestoneProgress, type Goal, type Milestone } from '@/lib/goals'
import { AddItemForm, ProgressBar, TaskList } from './task-list'
import { Leaf, ProgressRing } from './tree-glyphs'

const BARK = '#a98a66'

type MobileGoalTreeProps = {
  goal: Goal
  selectedId: string | null
  addingBranch: boolean
  canAddMilestone: boolean
  onSelect: (milestoneId: string) => void
  onToggleAddBranch: () => void
  onToggleTask: (milestoneId: string, taskId: string) => void
  onDeleteTask: (milestoneId: string, taskId: string) => void
  onAddTask: (milestoneId: string, title: string) => void
  onAddBranch: (title: string) => void
  onRenameBranch: (milestoneId: string, title: string) => void
  onDeleteBranch: (milestoneId: string) => void
}

export const MobileGoalTree = /*#__PURE__*/ memo(function MobileGoalTree({
  goal,
  selectedId,
  addingBranch,
  canAddMilestone,
  onSelect,
  onToggleAddBranch,
  onToggleTask,
  onDeleteTask,
  onAddTask,
  onAddBranch,
  onRenameBranch,
  onDeleteBranch,
}: MobileGoalTreeProps) {
  const progress = goalProgress(goal)
  const leafCount = goal.milestones.reduce((sum, m) => sum + m.tasks.length, 0)

  return (
    <div className="flex flex-col pb-4">
      <div className="relative h-56 overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 60% 70% at 50% 20%, rgba(255,250,222,0.95), transparent 70%)' }}
        />
        <Image
          src="/images/goal-tree.webp"
          alt={`A bare tree whose trunk is the goal "${goal.title}"`}
          fill
          priority
          sizes="100vw"
          className="select-none object-cover object-[50%_40%] mix-blend-multiply"
          style={{
            maskImage: 'linear-gradient(to bottom, #000 70%, transparent)',
            WebkitMaskImage: 'linear-gradient(to bottom, #000 70%, transparent)',
          }}
          draggable={false}
        />
      </div>

      <div className="-mt-6 flex flex-col items-center gap-2 px-5 text-center">
        <h1 className="text-balance font-serif text-[26px] font-semibold leading-tight text-foreground">{goal.title}</h1>
        <div className="flex items-center gap-2 text-[14px] text-ink-soft">
          <span className="rounded-full bg-moss px-2.5 py-1 text-[13px] font-bold leading-none text-chrome tabular-nums">
            {progress}%
          </span>
          <span>
            {goal.milestones.length} branches • {leafCount} leaves
          </span>
        </div>
      </div>

      <ol aria-label="Branches" className="relative mx-5 mt-6 flex flex-col gap-3">
        <span
          aria-hidden
          className="absolute bottom-6 left-[19px] top-6 w-[3px] rounded-full"
          style={{ background: `linear-gradient(to bottom, ${BARK}, #c9b08f)` }}
        />
        {goal.milestones.map((milestone) => (
          <MobileBranch
            key={milestone.id}
            milestone={milestone}
            open={milestone.id === selectedId}
            onToggle={() => onSelect(milestone.id)}
            onToggleTask={(taskId) => onToggleTask(milestone.id, taskId)}
            onDeleteTask={(taskId) => onDeleteTask(milestone.id, taskId)}
            onAddTask={(title) => onAddTask(milestone.id, title)}
            onRename={(title) => onRenameBranch(milestone.id, title)}
            onDelete={() => onDeleteBranch(milestone.id)}
          />
        ))}

        {canAddMilestone && (
          <li className="relative flex flex-col gap-3">
            <button
              type="button"
              onClick={onToggleAddBranch}
              aria-expanded={addingBranch}
              className="flex min-h-11 items-center gap-3 text-left"
            >
              <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-dashed border-pill-border bg-chrome text-moss">
                <Plus className="size-4" aria-hidden />
              </span>
              <span className="font-serif text-[17px] font-semibold text-ink-soft">Grow a branch</span>
            </button>
            {addingBranch && (
              <div className="yn-panel-in ml-[52px] rounded-[14px] border border-border bg-chrome p-4">
                <AddItemForm
                  label="Branch name"
                  placeholder="e.g. Studio launch party"
                  submitLabel="Grow"
                  onAdd={onAddBranch}
                  autoFocus
                />
              </div>
            )}
          </li>
        )}
      </ol>
    </div>
  )
})

type MobileBranchProps = {
  milestone: Milestone
  open: boolean
  onToggle: () => void
  onToggleTask: (taskId: string) => void
  onDeleteTask: (taskId: string) => void
  onAddTask: (title: string) => void
  onRename: (title: string) => void
  onDelete: () => void
}

const ConfirmDeleteDialog = /*#__PURE__*/ memo(function ConfirmDeleteDialog({
  open,
  onOpenChange,
  branchTitle,
  taskCount,
  onConfirm,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  branchTitle: string
  taskCount: number
  onConfirm: () => void
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-foreground/40 transition-opacity data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup
          aria-labelledby="delete-branch-title"
          aria-describedby="delete-branch-description"
          className="relative z-50 mx-3 w-[min(92vw,24rem)] rounded-[16px] border border-border bg-chrome p-5 shadow-[0_24px_60px_-20px_rgba(30,40,25,0.5)]"
        >
          <Dialog.Title id="delete-branch-title" className="font-serif text-[22px] font-semibold leading-tight text-foreground">
            Delete this branch?
          </Dialog.Title>
          <Dialog.Description id="delete-branch-description" className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
            &ldquo;{branchTitle}&rdquo; will be removed from the tree
            {taskCount > 0 ? ` along with its ${taskCount} ${taskCount === 1 ? 'leaf' : 'leaves'}` : ''}.
            This can&rsquo;t be undone.
          </Dialog.Description>
          <div className="mt-5 flex items-center justify-end gap-2">
            <Dialog.Close
              render={<button type="button" className="flex h-9 items-center rounded-[9px] px-3.5 text-[14px] font-semibold text-ink-soft transition-colors hover:bg-secondary" />}
            >
              Keep branch
            </Dialog.Close>
            <button
              type="button"
              onClick={() => {
                onConfirm()
                onOpenChange(false)
              }}
              className="flex h-9 items-center rounded-[9px] bg-destructive px-3.5 text-[14px] font-semibold text-chrome transition-opacity hover:brightness-110"
            >
              Delete branch
            </button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
})

export const MobileBranch = /*#__PURE__*/ memo(function MobileBranch({
  milestone,
  open,
  onToggle,
  onToggleTask,
  onDeleteTask,
  onAddTask,
  onRename,
  onDelete,
}: MobileBranchProps) {
  const progress = milestoneProgress(milestone)
  const done = milestone.tasks.filter((t) => t.done).length
  const [editing, setEditing] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const panelId = `branch-${milestone.id}`

  return (
    <li className="relative flex flex-col gap-3">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="group flex min-h-11 items-center text-left"
      >
        <span
          className={cn(
            'relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#a7ab90] transition-transform',
            open && 'scale-110 border-moss',
          )}
          style={{ background: 'radial-gradient(circle at 50% 45%, #fbf9ec 0%, #eceac9 55%, #cfd6b0 100%)' }}
        >
          <ProgressRing value={progress} className="absolute inset-[2px]" />
          <span className="relative text-[10px] font-bold leading-none text-moss tabular-nums">{progress}%</span>
        </span>
        <span aria-hidden className="h-[3px] w-3 shrink-0" style={{ background: BARK }} />
        <span
          className={cn(
            'flex min-w-0 flex-1 items-center justify-between gap-3 rounded-full py-2.5 pl-4 pr-3 text-chrome shadow-[0_3px_10px_-2px_rgba(60,80,50,0.35)] transition-colors',
            open ? 'bg-foreground' : 'bg-moss',
          )}
        >
          <span className="truncate font-serif text-[17px] font-semibold leading-tight">{milestone.title}</span>
          <span className="flex shrink-0 items-center gap-1.5 text-[13px] font-semibold tabular-nums opacity-90">
            <Leaf done className="w-3" />
            {done}/{milestone.tasks.length}
            <ChevronDown className={cn('size-4 transition-transform', open && 'rotate-180')} aria-hidden />
          </span>
        </span>
      </button>

      {open && (
        <div
          id={panelId}
          className="yn-panel-in ml-[52px] flex flex-col gap-4 rounded-[14px] border border-border bg-chrome p-4"
        >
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
              <ProgressBar value={progress} label={`${done} of ${milestone.tasks.length} leaves grown`} />
              <TaskList milestone={milestone} onToggle={onToggleTask} onDelete={onDeleteTask} />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="flex h-8 flex-1 items-center justify-center gap-2 rounded-[9px] border border-border text-[14px] font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  <Pencil className="size-4" aria-hidden />
                  Edit branch
                </button>
                <button
                  type="button"
                  onClick={() => setConfirming(true)}
                  className="flex h-8 flex-1 items-center justify-center gap-2 rounded-[9px] border border-border text-[14px] font-semibold text-foreground transition-colors hover:bg-secondary hover:text-destructive"
                >
                  <Trash2 className="size-4" aria-hidden />
                  Delete branch
                </button>
              </div>
              <div className="border-t border-border pt-4">
                <AddItemForm label="New leaf" placeholder="e.g. Order more clay" submitLabel="Add" onAdd={onAddTask} />
              </div>
            </>
          )}
        </div>
      )}

      <ConfirmDeleteDialog
        open={confirming}
        onOpenChange={setConfirming}
        branchTitle={milestone.title}
        taskCount={milestone.tasks.length}
        onConfirm={onDelete}
      />
    </li>
  )
})
