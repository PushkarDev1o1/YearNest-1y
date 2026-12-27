'use client'

import { goalProgress, milestoneProgress, MAX_BRANCHES } from '@/lib/goals'
import type { GoalTreeApi } from './use-goal-tree'
import { AddItemForm, ProgressBar, TaskList } from './task-list'
import { ProgressRing } from './tree-glyphs'

export function GoalListView({ tree }: { tree: GoalTreeApi }) {
  const { goal } = tree

  return (
    <div className="flex flex-col gap-6 px-4 py-6 sm:px-8 sm:py-8">
      <div className="flex flex-col gap-3">
        <h1 className="text-balance font-serif text-[32px] font-semibold leading-tight text-foreground sm:text-[38px]">
          {goal.title}
        </h1>
        <p className="max-w-[60ch] text-pretty text-[15px] leading-relaxed text-muted-foreground">{goal.intention}</p>
        <div className="max-w-md">
          <ProgressBar value={goalProgress(goal)} label="Whole tree" />
        </div>
      </div>

      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {goal.milestones.map((milestone) => {
          const progress = milestoneProgress(milestone)
          return (
            <li key={milestone.id} className="flex flex-col gap-4 rounded-[16px] border border-border bg-card p-5">
              <div className="flex items-center gap-3">
                <span className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-pill">
                  <ProgressRing value={progress} className="absolute inset-0" />
                  <span className="relative text-[11px] font-bold text-moss tabular-nums">{progress}%</span>
                </span>
                <h2 className="font-serif text-[22px] font-semibold leading-tight text-foreground">{milestone.title}</h2>
              </div>
              <TaskList milestone={milestone} onToggle={(taskId) => tree.toggleTask(milestone.id, taskId)} />
              <div className="mt-auto border-t border-border pt-4">
                <AddItemForm
                  label="New leaf"
                  placeholder="Add a small task"
                  submitLabel="Add"
                  onAdd={(title) => tree.addTask(milestone.id, title)}
                />
              </div>
            </li>
          )
        })}

        <li className="flex flex-col gap-3 rounded-[16px] border border-dashed border-pill-border bg-[rgba(242,240,223,0.45)] p-5">
          <h2 className="font-serif text-[22px] font-semibold text-foreground">Grow a branch</h2>
          {tree.canAddMilestone ? (
            <AddItemForm label="Branch name" placeholder="A new milestone" submitLabel="Grow" onAdd={tree.addMilestone} />
          ) : (
            <p className="text-[14px] leading-relaxed text-muted-foreground">
              This tree has all {MAX_BRANCHES} branches. Finish a few before planting more.
            </p>
          )}
        </li>
      </ul>
    </div>
  )
}
