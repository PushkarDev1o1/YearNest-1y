'use client'

import { useCallback, useState } from 'react'
import { BRANCH_SLOTS, type Goal } from '@/lib/goals'
import { BranchPanel, NewBranchPanel } from './branch-panel'
import { GoalHeader, type GoalViewMode } from './goal-header'
import { GoalListView } from './goal-list-view'
import { GoalPager, type GoalLink } from './goal-pager'
import { GoalTreeScene } from './goal-tree-scene'
import { MobileGoalTree } from './mobile-goal-tree'
import { useGoalTree } from './use-goal-tree'

type Focus = { kind: 'branch'; id: string } | { kind: 'new' } | null

export function GoalTreeView({ initialGoal, goals }: { initialGoal: Goal; goals: GoalLink[] }) {
  const tree = useGoalTree(initialGoal)
  const { goal } = tree
  const [view, setView] = useState<GoalViewMode>('tree')
  const [focus, setFocus] = useState<Focus>(null)
  const close = useCallback(() => setFocus(null), [])
  const toggleBranch = (id: string) =>
    setFocus((f) => (f?.kind === 'branch' && f.id === id ? null : { kind: 'branch', id }))

  const selectedIndex = focus?.kind === 'branch' ? goal.milestones.findIndex((m) => m.id === focus.id) : -1
  const selected = selectedIndex >= 0 ? goal.milestones[selectedIndex] : undefined
  const focusSlot =
    focus?.kind === 'new' ? BRANCH_SLOTS[goal.milestones.length] : selected ? BRANCH_SLOTS[selectedIndex] : undefined
  // Dock the panel opposite the active branch so it never covers it.
  const dock = focusSlot?.side === 'right' ? 'left' : 'right'

  return (
    <>
      <GoalHeader year={goal.year} view={view} onViewChange={setView} />

      {view === 'tree' ? (
        <section aria-label={`${goal.title} goal tree`} className="relative">
          <p className="sr-only">{goal.intention}</p>
          <div className="md:hidden">
            <MobileGoalTree
              goal={goal}
              selectedId={selected?.id ?? null}
              addingBranch={focus?.kind === 'new'}
              canAddMilestone={tree.canAddMilestone}
              onSelect={toggleBranch}
              onToggleAddBranch={() => setFocus((f) => (f?.kind === 'new' ? null : { kind: 'new' }))}
              onToggleTask={tree.toggleTask}
              onAddTask={tree.addTask}
              onAddBranch={(title) => setFocus({ kind: 'branch', id: tree.addMilestone(title) })}
            />
          </div>

          <div className="hidden md:contents">
          <GoalTreeScene
            goal={goal}
            selectedId={selected?.id ?? null}
            canAddMilestone={tree.canAddMilestone}
            onSelect={toggleBranch}
            onAddBranch={() => setFocus({ kind: 'new' })}
          />

          {selected && (
            <BranchPanel
              key={selected.id}
              dock={dock}
              onClose={close}
              milestone={selected}
              onToggleTask={(taskId) => tree.toggleTask(selected.id, taskId)}
              onAddTask={(title) => tree.addTask(selected.id, title)}
            />
          )}
          {focus?.kind === 'new' && tree.canAddMilestone && (
            <NewBranchPanel
              dock={dock}
              onClose={close}
              onAdd={(title) => setFocus({ kind: 'branch', id: tree.addMilestone(title) })}
            />
          )}
          </div>
        </section>
      ) : (
        <GoalListView tree={tree} />
      )}

      <GoalPager
        goals={goals}
        currentId={goal.id}
        hint={view === 'tree' ? 'Select a branch to tend its leaves' : 'Browse your other trees'}
      />
    </>
  )
}
