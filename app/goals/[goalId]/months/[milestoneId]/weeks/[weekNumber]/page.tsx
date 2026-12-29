import type { Metadata } from 'next'
import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { AppFrame } from '@/components/yearnest/app-frame'
import { WeekViewClient } from '@/components/week-view/week-view-client'
import { GOALS, getGoal } from '@/lib/goals'
import { getCalendarWeeks, getMonthDisplayName, resolveMonthIndex } from '@/lib/calendar'

type Props = {
  params: Promise<{ goalId: string; milestoneId: string; weekNumber: string }>
}

export function generateStaticParams() {
  return GOALS.flatMap((goal) =>
    goal.milestones.flatMap((m, idx) => {
      const monthIndex = resolveMonthIndex(m.title, idx)
      const weeks = getCalendarWeeks(goal.year, monthIndex)
      return weeks.map((w) => ({
        goalId: goal.id,
        milestoneId: m.id,
        weekNumber: String(w.weekNumber),
      }))
    }),
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { goalId, milestoneId, weekNumber } = await params
  const goal = getGoal(goalId)
  if (!goal) return { title: 'Week not found · YearNest' }
  const idx = goal.milestones.findIndex((m) => m.id === milestoneId)
  const milestone = idx >= 0 ? goal.milestones[idx] : undefined
  const monthName = milestone ? getMonthDisplayName(resolveMonthIndex(milestone.title, idx)) : 'Month'
  return {
    title: `Week ${weekNumber} · ${monthName} · ${goal.year} · YearNest`,
    description: `Weekly task planning for ${monthName} ${goal.year} in ${goal.title}.`,
  }
}

export default async function WeekPage({ params }: Props) {
  const { goalId, milestoneId, weekNumber } = await params
  const goal = getGoal(goalId)
  if (!goal) notFound()

  const parsedWeek = Number.parseInt(weekNumber, 10)
  if (!Number.isFinite(parsedWeek) || parsedWeek < 1 || parsedWeek > 5) {
    notFound()
  }

  return (
    <AppFrame>
      <Suspense fallback={<div className="min-h-dvh bg-[#f6f3e8]" />}>
        <WeekViewClient initialGoal={goal} milestoneId={milestoneId} weekNumber={parsedWeek} />
      </Suspense>
    </AppFrame>
  )
}
