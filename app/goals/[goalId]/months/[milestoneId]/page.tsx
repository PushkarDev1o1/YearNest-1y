import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AppFrame } from '@/components/yearnest/app-frame'
import { MonthViewClient } from '@/components/month-view/month-view-client'
import { GOALS, getGoal } from '@/lib/goals'
import { getMonthDisplayName, resolveMonthIndex } from '@/lib/calendar'

type Props = {
  params: Promise<{ goalId: string; milestoneId: string }>
}

export function generateStaticParams() {
  return GOALS.flatMap((goal) =>
    goal.milestones.map((m) => ({
      goalId: goal.id,
      milestoneId: m.id,
    })),
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { goalId, milestoneId } = await params
  const goal = getGoal(goalId)
  if (!goal) return { title: 'Month not found · YearNest' }
  const idx = goal.milestones.findIndex((m) => m.id === milestoneId)
  const milestone = idx >= 0 ? goal.milestones[idx] : undefined
  const monthName = milestone ? getMonthDisplayName(resolveMonthIndex(milestone.title, idx)) : 'Month'
  return {
    title: `${monthName} · ${goal.year} · YearNest`,
    description: `${monthName} weekly branches and monthly goals for ${goal.title}.`,
  }
}

export default async function MonthPage({ params }: Props) {
  const { goalId, milestoneId } = await params
  const goal = getGoal(goalId)
  if (!goal) notFound()

  return (
    <AppFrame>
      <MonthViewClient initialGoal={goal} milestoneId={milestoneId} />
    </AppFrame>
  )
}
