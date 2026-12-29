'use client'

import { useRouter } from 'next/navigation'
import { useCallback, useMemo, useState } from 'react'
import { BRANCH_SLOTS, type Goal } from '@/lib/goals'
import { cn } from '@/lib/utils'
import { BranchPanel, NewBranchPanel } from './branch-panel'
import { GoalHeader, type GoalViewMode } from './goal-header'
import { GoalListView } from './goal-list-view'
import { GoalPager, type GoalLink } from './goal-pager'
import { GoalTreeScene } from './goal-tree-scene'
import { MobileGoalTree } from './mobile-goal-tree'
import { useGoalTree } from './use-goal-tree'

type Focus = { kind: 'branch'; id: string } | { kind: 'new' } | null

export function GoalTreeView({ initialGoal, goals }: { initialGoal: Goal; goals: GoalLink[] }) {
  const router = useRouter()
  const tree = useGoalTree(initialGoal)
  const { goal } = tree
  const [view, setView] = useState<GoalViewMode>('tree')
  const [focus, setFocus] = useState<Focus>(null)
  const close = useCallback(() => setFocus(null), [])
  const openMonth = useCallback(
    (id: string) => {
      router.push(`/goals/${goal.id}/months/${id}`)
    },
    [router, goal.id],
  )

  const selectedIndex = focus?.kind === 'branch' ? goal.milestones.findIndex((m) => m.id === focus.id) : -1
  const selected = selectedIndex >= 0 ? goal.milestones[selectedIndex] : undefined
  const focusSlot =
    focus?.kind === 'new' ? BRANCH_SLOTS[goal.milestones.length] : selected ? BRANCH_SLOTS[selectedIndex] : undefined
  // Dock the panel opposite the active branch so it never covers it.
  const dock = focusSlot?.side === 'right' ? 'left' : 'right'
  const panelOpen = Boolean(selected) || (focus?.kind === 'new' && tree.canAddMilestone)

  const selectedId = selected?.id ?? null
  const onAddBranch = useCallback(() => setFocus({ kind: 'new' }), [])
  const onAddBranchSubmit = useCallback(
    (title: string) => setFocus({ kind: 'branch', id: tree.addMilestone(title) }),
    [tree.addMilestone],
  )
  const onToggleAddBranch = useCallback(() => setFocus((f) => (f?.kind === 'new' ? null : { kind: 'new' })), [])
  const onMobileAddTask = useCallback(
    (title: string) => selectedId && tree.addTask(selectedId, title),
    [tree.addTask, selectedId],
  )
  const onMobileRenameBranch = useCallback(
    (title: string) => selectedId && tree.renameMilestone(selectedId, title),
    [tree.renameMilestone, selectedId],
  )
  const onMobileDeleteBranch = useCallback(() => selectedId && tree.deleteMilestone(selectedId), [
    tree.deleteMilestone,
    selectedId,
  ])
  const onPanelToggleTask = useCallback(
    (taskId: string) => selectedId && tree.toggleTask(selectedId, taskId),
    [tree.toggleTask, selectedId],
  )
  const onPanelDeleteTask = useCallback(
    (taskId: string) => selectedId && tree.deleteTask(selectedId, taskId),
    [tree.deleteTask, selectedId],
  )
  const onPanelAddTask = useCallback(
    (title: string) => selectedId && tree.addTask(selectedId, title),
    [tree.addTask, selectedId],
  )
  const onPanelRenameBranch = useCallback(
    (title: string) => selectedId && tree.renameMilestone(selectedId, title),
    [tree.renameMilestone, selectedId],
  )
  const onPanelDeleteBranch = useCallback(() => selectedId && tree.deleteMilestone(selectedId), [
    tree.deleteMilestone,
    selectedId,
  ])

  const memoizedGoals = useMemo(() => goals, [goals])

  return (
    <>
      <GoalHeader year={goal.year} view={view} onViewChange={setView} />

      {view === 'tree' ? (
        <section aria-label={`${goal.title} goal tree`} className="relative">
          <p className="sr-only">{goal.intention}</p>
          <div className="md:hidden">
            <MobileGoalTree
              goal={goal}
              selectedId={selectedId}
              addingBranch={focus?.kind === 'new'}
              canAddMilestone={tree.canAddMilestone}
              onSelect={openMonth}
              onToggleAddBranch={onToggleAddBranch}
              onToggleTask={tree.toggleTask}
              onDeleteTask={tree.deleteTask}
              onAddTask={onMobileAddTask}
              onAddBranch={onAddBranchSubmit}
              onRenameBranch={onMobileRenameBranch}
              onDeleteBranch={onMobileDeleteBranch}
            />
          </div>

          <div className={cn('hidden md:flex', dock === 'left' && 'md:flex-row-reverse')}>
            <div className="min-w-0 flex-1">
              <GoalTreeScene
                goal={goal}
                selectedId={selectedId}
                revealSide={panelOpen ? focusSlot?.side ?? null : null}
                canAddMilestone={tree.canAddMilestone}
                onSelect={openMonth}
                onAddBranch={onAddBranch}
              />
            </div>

            {panelOpen && selectedId && (
              <div className={cn('w-[320px] shrink-0', dock === 'right' ? 'mr-4' : 'ml-4')}>
                <BranchPanel
                  key={selectedId}
                  dock={dock}
                  onClose={close}
                  milestone={selected!}
                  onToggleTask={onPanelToggleTask}
                  onDeleteTask={onPanelDeleteTask}
                  onAddTask={onPanelAddTask}
                  onRename={onPanelRenameBranch}
                  onDelete={onPanelDeleteBranch}
                />
              </div>
            )}
            {panelOpen && focus?.kind === 'new' && (
              <div className={cn('w-[320px] shrink-0', dock === 'right' ? 'mr-4' : 'ml-4')}>
                <NewBranchPanel
                  dock={dock}
                  onClose={close}
                  onAdd={onAddBranchSubmit}
                />
              </div>
            )}
          </div>
        </section>
      ) : (
        <GoalListView
          goal={goal}
          canAddMilestone={tree.canAddMilestone}
          addMilestone={tree.addMilestone}
          toggleTask={tree.toggleTask}
          deleteTask={tree.deleteTask}
          addTask={tree.addTask}
          renameMilestone={tree.renameMilestone}
          deleteMilestone={tree.deleteMilestone}
        />
      )}

      <GoalPager
        goals={memoizedGoals}
        currentId={goal.id}
        hint={view === 'tree' ? 'Select a branch to tend its leaves' : 'Browse your other trees'}
      />
    </>
  )
}
