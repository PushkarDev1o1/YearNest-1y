import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AppFrame } from '@/components/yearnest/app-frame'
import { GoalTreeView } from '@/components/goal-tree/goal-tree-view'
import { GOALS, getGoal } from '@/lib/goals'

type Props = { params: Promise<{ goalId: string }> }

export function generateStaticParams() {
  return GOALS.map((goal) => ({ goalId: goal.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const goal = getGoal((await params).goalId)
  if (!goal) return { title: 'Tree not found · YearNest' }
  return { title: `${goal.title} · ${goal.year} · YearNest`, description: goal.intention }
}

export default async function GoalPage({ params }: Props) {
  const goal = getGoal((await params).goalId)
  if (!goal) notFound()

  const goals = GOALS.map(({ id, year, title }) => ({ id, year, title }))

  return (
    <AppFrame>
      <GoalTreeView key={goal.id} initialGoal={goal} goals={goals} />
    </AppFrame>
  )
}
