'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { ArrowLeft, CalendarDays, ChevronLeft, ChevronRight, ListTodo, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getCalendarWeeks, getMonthDisplayName, resolveMonthIndex } from '@/lib/calendar'
import {
  createDefaultWeekDays,
  dayProgress,
  getWeekTasks,
  weekProgress,
  type Goal,
  type Task,
  type WeekTaskMode,
} from '@/lib/goals'
import { useGoalTree } from '@/components/goal-tree/use-goal-tree'
import { NestedHeader } from '@/components/goal-tree/nested-header'
import { AddItemForm, ProgressBar } from '@/components/goal-tree/task-list'
import { Leaf, ProgressRing } from '@/components/goal-tree/tree-glyphs'

function LeafTaskRows({
  tasks,
  emptyText,
  onToggle,
  onDelete,
}: {
  tasks: Task[]
  emptyText: string
  onToggle: (taskId: string) => void
  onDelete: (taskId: string) => void
}) {
  if (tasks.length === 0) {
    return <p className="py-2 text-[14px] leading-relaxed text-muted-foreground">{emptyText}</p>
  }

  return (
    <ul className="flex flex-col gap-1">
      {tasks.map((task) => (
        <li key={task.id} className="yn-task-row flex items-center rounded-lg pr-1 transition-colors hover:bg-secondary">
          <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-lg px-2 py-2">
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => onToggle(task.id)}
              className="peer sr-only"
            />
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-pill-border bg-pill peer-focus-visible:ring-2 peer-focus-visible:ring-ring">
              <Leaf done={task.done} className="w-[14px]" />
            </span>
            <span
              className={cn(
                'text-[15px] leading-snug transition-colors',
                task.done ? 'text-muted-foreground line-through decoration-sage' : 'text-foreground',
              )}
            >
              {task.title}
            </span>
          </label>
          <button
            type="button"
            onClick={() => onDelete(task.id)}
            aria-label={`Delete ${task.title}`}
            className="yn-task-delete flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:size-6"
          >
            <X className="size-3.5" aria-hidden />
          </button>
        </li>
      ))}
    </ul>
  )
}

export function WeekViewClient({
  initialGoal,
  milestoneId,
  weekNumber,
}: {
  initialGoal: Goal
  milestoneId: string
  weekNumber: number
}) {
  const searchParams = useSearchParams()
  const tree = useGoalTree(initialGoal)
  const { goal } = tree

  const milestoneIndex = goal.milestones.findIndex((m) => m.id === milestoneId)
  const milestone = milestoneIndex >= 0 ? goal.milestones[milestoneIndex] : undefined

  const monthIndex = useMemo(
    () => (milestone ? resolveMonthIndex(milestone.title, milestoneIndex) : 0),
    [milestone, milestoneIndex],
  )
  const monthName = useMemo(() => getMonthDisplayName(monthIndex), [monthIndex])
  const calendarWeeks = useMemo(() => getCalendarWeeks(goal.year, monthIndex), [goal.year, monthIndex])

  const currentWeek = calendarWeeks.find((w) => w.weekNumber === weekNumber) ?? calendarWeeks[0]
  const weekId = currentWeek?.id ?? `w${weekNumber}`
  const weekPlan = milestone?.weeks?.find((w) => w.id === weekId || w.title === currentWeek?.label)

  const initialQueryMode = searchParams.get('mode') === 'daily' ? 'daily' : null
  const [localMode, setLocalMode] = useState<WeekTaskMode>(initialQueryMode ?? weekPlan?.mode ?? 'simple')

  useEffect(() => {
    if (initialQueryMode) {
      setLocalMode(initialQueryMode)
    } else if (weekPlan?.mode) {
      setLocalMode(weekPlan.mode)
    }
  }, [initialQueryMode, weekPlan?.mode])

  const handleModeChange = (mode: WeekTaskMode) => {
    setLocalMode(mode)
    if (milestone) {
      tree.setWeekMode(milestone.id, weekId, mode)
    }
  }

  if (!milestone || !currentWeek) {
    return (
      <div className="flex flex-col items-center gap-4 px-6 py-24 text-center">
        <h1 className="font-serif text-[32px] font-semibold text-foreground">Week not found</h1>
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

  const allWeekTasks = getWeekTasks(weekPlan)
  const doneCount = allWeekTasks.filter((t) => t.done).length
  const totalProgress = weekProgress(weekPlan)
  const storedDays = weekPlan?.days && weekPlan.days.length > 0 ? weekPlan.days : createDefaultWeekDays()

  const prevWeek = calendarWeeks.find((w) => w.weekNumber === currentWeek.weekNumber - 1)
  const nextWeek = calendarWeeks.find((w) => w.weekNumber === currentWeek.weekNumber + 1)

  return (
    <div className="min-h-dvh bg-[#f6f3e8]">
      <NestedHeader
        goalId={goal.id}
        year={goal.year}
        milestoneId={milestone.id}
        monthName={monthName}
        activeLevel={localMode === 'daily' ? 'day' : 'week'}
        weekNumber={currentWeek.weekNumber}
        weekLabel={currentWeek.label}
        statusPill={localMode === 'daily' ? 'Week View • Daily Planning' : 'Week View • Simple Task List'}
        onSelectWeekMode={() => handleModeChange('simple')}
        onSelectDayMode={() => handleModeChange('daily')}
      />

      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-3 py-5 sm:px-6 sm:py-7 lg:px-8">
        {/* Top Week Summary & Mode Switcher */}
        <section className="rounded-[20px] border border-[#ddd7c3] bg-[#fbf9f2] p-5 shadow-[0_14px_34px_-18px_rgba(88,78,52,0.25)] sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <Link
                href={`/goals/${goal.id}/months/${milestone.id}`}
                className="inline-flex w-fit items-center gap-1.5 text-[13px] font-medium text-moss transition-colors hover:underline"
              >
                <ArrowLeft className="size-3.5" aria-hidden />
                Back to {monthName} branches
              </Link>
              <div className="flex flex-wrap items-baseline gap-3">
                <h1 className="font-serif text-[30px] font-semibold leading-tight text-foreground sm:text-[34px]">
                  {currentWeek.dateRange}
                </h1>
                <span className="rounded-full bg-pill px-3 py-1 text-[13px] font-semibold text-ink-soft">
                  {currentWeek.label} • {monthName} {goal.year}
                </span>
              </div>
              <p className="text-[14px] text-ink-soft">
                {allWeekTasks.length === 0
                  ? 'Organise this week with a simple task list or plan day-by-day from Monday to Sunday.'
                  : `${doneCount} of ${allWeekTasks.length} ${allWeekTasks.length === 1 ? 'task' : 'tasks'} completed this week`}
              </p>
            </div>

            {/* Mode Switcher */}
            <div className="flex flex-col items-start gap-2 sm:items-end">
              <div
                role="radiogroup"
                aria-label="Task organisation mode"
                className="inline-flex rounded-full border border-[#ddd7c3] bg-[#efece0] p-1"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={localMode === 'simple'}
                  onClick={() => handleModeChange('simple')}
                  className={cn(
                    'flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all',
                    localMode === 'simple'
                      ? 'bg-moss font-semibold text-chrome shadow-sm'
                      : 'text-ink-soft hover:text-foreground',
                  )}
                >
                  <ListTodo className="size-3.5" aria-hidden />
                  Simple Task List
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={localMode === 'daily'}
                  onClick={() => handleModeChange('daily')}
                  className={cn(
                    'flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all',
                    localMode === 'daily'
                      ? 'bg-moss font-semibold text-chrome shadow-sm'
                      : 'text-ink-soft hover:text-foreground',
                  )}
                >
                  <CalendarDays className="size-3.5" aria-hidden />
                  Daily Planning
                </button>
              </div>

              <div className="flex items-center gap-2 text-[13px] text-ink-soft">
                {prevWeek ? (
                  <Link
                    href={`/goals/${goal.id}/months/${milestone.id}/weeks/${prevWeek.weekNumber}`}
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 hover:bg-secondary hover:text-foreground"
                  >
                    <ChevronLeft className="size-3.5" aria-hidden />
                    {prevWeek.label}
                  </Link>
                ) : (
                  <span className="px-2.5 py-1 text-muted-foreground/50">Start of month</span>
                )}
                <span aria-hidden className="text-border">
                  •
                </span>
                {nextWeek ? (
                  <Link
                    href={`/goals/${goal.id}/months/${milestone.id}/weeks/${nextWeek.weekNumber}`}
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 hover:bg-secondary hover:text-foreground"
                  >
                    {nextWeek.label}
                    <ChevronRight className="size-3.5" aria-hidden />
                  </Link>
                ) : (
                  <span className="px-2.5 py-1 text-muted-foreground/50">End of month</span>
                )}
              </div>
            </div>
          </div>

          <div className="mt-4 max-w-md">
            <ProgressBar value={totalProgress} label="Weekly progress" />
          </div>
        </section>

        {/* Mode Content */}
        {localMode === 'simple' ? (
          <section
            aria-label="Simple task list"
            className="mx-auto w-full max-w-[780px] rounded-[20px] border border-[#ddd7c3] bg-[#fbf9f2] p-5 shadow-[0_14px_34px_-18px_rgba(88,78,52,0.22)] sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between border-b border-border/80 pb-3">
              <div>
                <h2 className="font-serif text-[22px] font-semibold text-foreground">Tasks for {currentWeek.label}</h2>
                <p className="text-[13px] text-ink-soft">Flexible tasks without specific day assignments.</p>
              </div>
              <div className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-pill">
                <ProgressRing value={weekProgress(weekPlan)} className="size-10" />
                <span className="absolute text-[10px] font-bold text-moss tabular-nums">
                  {weekProgress(weekPlan)}%
                </span>
              </div>
            </div>

            <LeafTaskRows
              tasks={weekPlan?.tasks ?? []}
              emptyText="No tasks yet for this week. Add your first leaf below."
              onToggle={(taskId) => tree.toggleWeekTask(milestone.id, weekId, taskId)}
              onDelete={(taskId) => tree.deleteWeekTask(milestone.id, weekId, taskId)}
            />

            <div className="mt-5 border-t border-border/80 pt-4">
              <AddItemForm
                label="New weekly task"
                placeholder={`Add a task for ${currentWeek.dateRange}...`}
                submitLabel="Add"
                onAdd={(title) => tree.addWeekTask(milestone.id, weekId, title)}
              />
            </div>
          </section>
        ) : (
          <section aria-label="Daily planning Monday through Sunday" className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {currentWeek.days.map((calDay) => {
              const dayPlan = storedDays.find((d) => d.id === calDay.id) ?? {
                id: calDay.id,
                title: calDay.dayName,
                tasks: [],
              }
              const pct = dayProgress(dayPlan)

              return (
                <article
                  key={calDay.id}
                  className={cn(
                    'flex flex-col gap-3 rounded-[18px] border bg-[#fbf9f2] p-4 shadow-[0_10px_24px_-16px_rgba(88,78,52,0.2)]',
                    calDay.inMonth ? 'border-[#ddd7c3]' : 'border-dashed border-[#e2dcc8] opacity-85',
                  )}
                >
                  <div className="flex items-center justify-between gap-2 border-b border-border/70 pb-2.5">
                    <div>
                      <h2 className="font-serif text-[20px] font-semibold leading-tight text-foreground">
                        {calDay.dayName}
                      </h2>
                      <p className="text-[12.5px] font-medium text-ink-soft">
                        {calDay.dateLabel}
                        {!calDay.inMonth && ' (Adjacent month)'}
                      </p>
                    </div>
                    <div className="relative flex size-10 shrink-0 items-center justify-center rounded-full bg-pill">
                      <ProgressRing value={pct} className="size-9" />
                      <span className="absolute text-[10px] font-bold text-moss tabular-nums">{pct}%</span>
                    </div>
                  </div>

                  <div className="min-h-[60px] flex-1">
                    <LeafTaskRows
                      tasks={dayPlan.tasks}
                      emptyText="No tasks planned."
                      onToggle={(taskId) => tree.toggleWeekDayTask(milestone.id, weekId, calDay.id, taskId)}
                      onDelete={(taskId) => tree.deleteWeekDayTask(milestone.id, weekId, calDay.id, taskId)}
                    />
                  </div>

                  <div className="mt-auto border-t border-border/70 pt-3">
                    <AddItemForm
                      label={`Add task for ${calDay.dayName}`}
                      placeholder={`Plan for ${calDay.shortName}...`}
                      submitLabel="Add"
                      onAdd={(title) => tree.addWeekDayTask(milestone.id, weekId, calDay.id, title)}
                    />
                  </div>
                </article>
              )
            })}
          </section>
        )}
      </div>
    </div>
  )
}
