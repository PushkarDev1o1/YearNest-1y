'use client'

import Link from 'next/link'
import { useMemo } from 'react'
import { ArrowLeft } from 'lucide-react'
import { getCalendarWeeks, getMonthDisplayName, resolveMonthIndex } from '@/lib/calendar'
import { type Goal } from '@/lib/goals'
import { useGoalTree } from '@/components/goal-tree/use-goal-tree'
import { NestedHeader } from '@/components/goal-tree/nested-header'
import { MonthlyGoalsSection } from '@/components/goal-tree/monthly-goals-section'
import { MonthBranchScene } from './month-branch-scene'

export function MonthViewClient({
  initialGoal,
  milestoneId,
}: {
  initialGoal: Goal
  milestoneId: string
}) {
  const tree = useGoalTree(initialGoal)
  const { goal } = tree

  const milestoneIndex = goal.milestones.findIndex((m) => m.id === milestoneId)
  const milestone = milestoneIndex >= 0 ? goal.milestones[milestoneIndex] : undefined

  const monthIndex = useMemo(
    () => (milestone ? resolveMonthIndex(milestone.title, milestoneIndex) : 0),
    [milestone, milestoneIndex],
  )
  const monthName = useMemo(() => getMonthDisplayName(monthIndex), [monthIndex])
  const calendarWeeks = useMemo(
    () => getCalendarWeeks(goal.year, monthIndex),
    [goal.year, monthIndex],
  )

  if (!milestone) {
    return (
      <div className="flex flex-col items-center gap-4 px-6 py-24 text-center">
        <h1 className="font-serif text-[32px] font-semibold text-foreground">Month branch not found</h1>
        <Link
          href={`/goals/${goal.id}`}
          className="flex items-center gap-2 rounded-full bg-moss px-5 py-2.5 text-[15px] font-semibold text-chrome hover:brightness-110"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back to {goal.year}
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-dvh bg-[#f6f3e8]">
      <NestedHeader
        goalId={goal.id}
        year={goal.year}
        milestoneId={milestone.id}
        monthName={monthName}
        activeLevel="month"
        weekNumber={1}
        statusPill="Month View • Week Selection"
      />

      <div className="mx-auto flex max-w-[1380px] flex-col gap-6 px-3 py-5 sm:px-6 sm:py-6 lg:px-8">
        <MonthBranchScene
          goalId={goal.id}
          milestoneId={milestone.id}
          monthName={monthName}
          calendarWeeks={calendarWeeks}
          weekPlans={milestone.weeks ?? []}
        />

        <MonthlyGoalsSection
          milestone={milestone}
          monthName={monthName}
          onAdd={(title) => tree.addMonthlyGoal(milestone.id, title)}
          onToggle={(id) => tree.toggleMonthlyGoal(milestone.id, id)}
          onDelete={(id) => tree.deleteMonthlyGoal(milestone.id, id)}
          onRename={(id, title) => tree.renameMonthlyGoal(milestone.id, id, title)}
        />
      </div>
    </div>
  )
}
