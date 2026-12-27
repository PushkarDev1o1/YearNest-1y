'use client'

import Image from 'next/image'
import { ChevronDown, Plus } from 'lucide-react'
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
  onAddTask: (milestoneId: string, title: string) => void
  onAddBranch: (title: string) => void
}

export function MobileGoalTree({
  goal,
  selectedId,
  addingBranch,
  canAddMilestone,
  onSelect,
  onToggleAddBranch,
  onToggleTask,
  onAddTask,
  onAddBranch,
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
          src="/images/goal-tree.png"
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
            onAddTask={(title) => onAddTask(milestone.id, title)}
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
}

type MobileBranchProps = {
  milestone: Milestone
  open: boolean
  onToggle: () => void
  onToggleTask: (taskId: string) => void
  onAddTask: (title: string) => void
}

function MobileBranch({ milestone, open, onToggle, onToggleTask, onAddTask }: MobileBranchProps) {
  const progress = milestoneProgress(milestone)
  const done = milestone.tasks.filter((t) => t.done).length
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
          <ProgressBar value={progress} label={`${done} of ${milestone.tasks.length} leaves grown`} />
          <TaskList milestone={milestone} onToggle={onToggleTask} />
          <div className="border-t border-border pt-4">
            <AddItemForm label="New leaf" placeholder="e.g. Order more clay" submitLabel="Add" onAdd={onAddTask} />
          </div>
        </div>
      )}
    </li>
  )
}
