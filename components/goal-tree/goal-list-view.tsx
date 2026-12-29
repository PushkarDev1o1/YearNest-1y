'use client'

import Link from 'next/link'
import { memo, useCallback, useState } from 'react'
import { ArrowRight, Pencil, Trash2 } from 'lucide-react'
import { goalProgress, milestoneProgress, MAX_BRANCHES, type Goal, type Milestone } from '@/lib/goals'
import { AddItemForm, ProgressBar, TaskList } from './task-list'
import { ProgressRing } from './tree-glyphs'
import { RenameDialog, DeleteConfirmDialog } from './branch-dialogs'

type BranchDialogsProps = {
  editingMilestone: Milestone | null
  deletingMilestone: Milestone | null
  onCloseEdit: () => void
  onCloseDelete: () => void
  onRename: (milestoneId: string, title: string) => void
  onDelete: (milestoneId: string) => void
}

function BranchDialogs({
  editingMilestone,
  deletingMilestone,
  onCloseEdit,
  onCloseDelete,
  onRename,
  onDelete,
}: BranchDialogsProps) {
  return (
    <>
      <RenameDialog
        open={editingMilestone !== null}
        onOpenChange={(open) => !open && onCloseEdit()}
        branchTitle={editingMilestone?.title ?? ''}
        onConfirm={(title) => {
          if (editingMilestone) onRename(editingMilestone.id, title)
        }}
      />
      <DeleteConfirmDialog
        open={deletingMilestone !== null}
        onOpenChange={(open) => !open && onCloseDelete()}
        branchTitle={deletingMilestone?.title ?? ''}
        taskCount={deletingMilestone?.tasks.length ?? 0}
        onConfirm={() => {
          if (deletingMilestone) onDelete(deletingMilestone.id)
        }}
      />
    </>
  )
}

type GoalListViewProps = {
  goal: Goal
  canAddMilestone: boolean
  addMilestone: (title: string) => void
  toggleTask: (milestoneId: string, taskId: string) => void
  deleteTask: (milestoneId: string, taskId: string) => void
  addTask: (milestoneId: string, title: string) => void
  renameMilestone: (milestoneId: string, title: string) => void
  deleteMilestone: (milestoneId: string) => void
}

export const GoalListView = /*#__PURE__*/ memo(function GoalListView({
  goal,
  canAddMilestone,
  addMilestone,
  toggleTask,
  deleteTask,
  addTask,
  renameMilestone,
  deleteMilestone,
}: GoalListViewProps) {
  const [editing, setEditing] = useState<string | null>(null)
  const [deleting, setDeleting] = useState<string | null>(null)
  const editingMilestone = goal.milestones.find((m) => m.id === editing) ?? null
  const deletingMilestone = goal.milestones.find((m) => m.id === deleting) ?? null
  const progress = goalProgress(goal)

  return (
    <div className="flex flex-col gap-6 px-4 py-6 sm:px-8 sm:py-8">
      <div className="flex flex-col gap-3">
        <h1 className="text-balance font-serif text-[32px] font-semibold leading-tight text-foreground sm:text-[38px]">
          {goal.title}
        </h1>
        <p className="max-w-[60ch] text-pretty text-[15px] leading-relaxed text-muted-foreground">{goal.intention}</p>
        <div className="max-w-md">
          <ProgressBar value={progress} label="Whole tree" />
        </div>
      </div>

      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {goal.milestones.map((milestone) => {
          const progress = milestoneProgress(milestone)
          const onToggleTask = useCallback(
            (taskId: string) => toggleTask(milestone.id, taskId),
            [toggleTask, milestone.id],
          )
          const onDeleteTask = useCallback(
            (taskId: string) => deleteTask(milestone.id, taskId),
            [deleteTask, milestone.id],
          )
          const onAddTask = useCallback(
            (title: string) => addTask(milestone.id, title),
            [addTask, milestone.id],
          )
          return (
            <li key={milestone.id} className="flex flex-col gap-4 rounded-[16px] border border-border bg-card p-5">
              <div className="flex items-center gap-3">
                <span className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-pill">
                  <ProgressRing value={progress} className="absolute inset-0" />
                  <span className="relative text-[11px] font-bold text-moss tabular-nums">{progress}%</span>
                </span>
                <Link
                  href={`/goals/${goal.id}/months/${milestone.id}`}
                  className="group flex min-w-0 flex-1 items-center justify-between gap-2 rounded-lg px-1 py-0.5 transition-colors hover:text-moss"
                >
                  <h2 className="truncate font-serif text-[22px] font-semibold leading-tight text-foreground group-hover:text-moss">
                    {milestone.title}
                  </h2>
                  <ArrowRight className="size-4 shrink-0 text-ink-soft opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden />
                </Link>
              </div>
              <TaskList milestone={milestone} onToggle={onToggleTask} onDelete={onDeleteTask} />
              <div className="mt-auto flex flex-col gap-3 border-t border-border pt-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditing(milestone.id)}
                    className="flex h-9 flex-1 items-center justify-center gap-2 rounded-[9px] border border-border text-[14px] font-semibold text-foreground transition-colors hover:bg-secondary"
                  >
                    <Pencil className="size-4" aria-hidden />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleting(milestone.id)}
                    className="flex h-9 flex-1 items-center justify-center gap-2 rounded-[9px] border border-border text-[14px] font-semibold text-foreground transition-colors hover:bg-secondary hover:text-destructive"
                  >
                    <Trash2 className="size-4" aria-hidden />
                    Delete
                  </button>
                </div>
                <AddItemForm label="New leaf" placeholder="Add a small task" submitLabel="Add" onAdd={onAddTask} />
              </div>
            </li>
          )
        })}

        <li className="flex flex-col gap-3 rounded-[16px] border border-dashed border-pill-border bg-[rgba(242,240,223,0.45)] p-5">
          <h2 className="font-serif text-[22px] font-semibold text-foreground">Grow a branch</h2>
          {canAddMilestone ? (
            <AddItemForm label="Branch name" placeholder="A new milestone" submitLabel="Grow" onAdd={addMilestone} />
          ) : (
            <p className="text-[14px] leading-relaxed text-muted-foreground">
              This tree has all {MAX_BRANCHES} branches. Finish a few before planting more.
            </p>
          )}
        </li>
      </ul>

      <BranchDialogs
        editingMilestone={editingMilestone}
        deletingMilestone={deletingMilestone}
        onCloseEdit={() => setEditing(null)}
        onCloseDelete={() => setDeleting(null)}
        onRename={renameMilestone}
        onDelete={deleteMilestone}
      />
    </div>
  )
})
