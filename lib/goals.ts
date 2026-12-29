export type Task = {
  id: string
  title: string
  done: boolean
}

export type MonthlyGoal = {
  id: string
  title: string
  done: boolean
}

export type DayPlan = {
  id: string
  title: string
  tasks: Task[]
}

export type WeekTaskMode = 'simple' | 'daily'

export type WeekPlan = {
  id: string
  title: string
  tasks: Task[]
  days?: DayPlan[]
  mode?: WeekTaskMode
}

export type Milestone = {
  id: string
  title: string
  tasks: Task[]
  monthlyGoals?: MonthlyGoal[]
  weeks?: WeekPlan[]
}

export type Goal = {
  id: string
  year: number
  title: string
  intention: string
  milestones: Milestone[]
}

/** Node positions on /images/goal-tree.webp as % of the image, ordered from the lowest left
 *  branch up and over the crown to the lowest right branch. Rows are evenly spaced (rather
 *  than pinned to the exact tips, which bunch at the crown) so labels never overlap. */
export const BRANCH_SLOTS = [
  { x: 14, y: 61, side: 'left' },
  { x: 13, y: 50, side: 'left' },
  { x: 15, y: 39, side: 'left' },
  { x: 20, y: 28, side: 'left' },
  { x: 27, y: 17, side: 'left' },
  { x: 35, y: 6, side: 'left' },
  { x: 65, y: 6, side: 'right' },
  { x: 73, y: 17, side: 'right' },
  { x: 80, y: 28, side: 'right' },
  { x: 85, y: 39, side: 'right' },
  { x: 87, y: 50, side: 'right' },
  { x: 86, y: 61, side: 'right' },
] as const

export type BranchSlot = (typeof BRANCH_SLOTS)[number]

export const MAX_BRANCHES = BRANCH_SLOTS.length

const task = (id: string, title: string, done = false): Task => ({ id, title, done })

export const GOALS: Goal[] = [
  {
    id: 'lisbon-half-marathon',
    year: 2026,
    title: 'Run the Lisbon Half',
    intention: 'Build a steady running habit and cross the finish line feeling strong.',
    milestones: [
      {
        id: 'm1',
        title: 'Base miles',
        tasks: [task('t1', 'Run 3x a week for a month', true), task('t2', 'Buy proper shoes', true)],
      },
      {
        id: 'm2',
        title: 'First 10K',
        tasks: [task('t3', 'Sign up for a local 10K', true), task('t4', 'Finish under 60 min', true)],
      },
      {
        id: 'm3',
        title: 'Long runs',
        tasks: [task('t5', 'Reach 15 km', true), task('t6', 'Reach 18 km', true), task('t7', 'Practise fuelling', true)],
      },
      {
        id: 'm4',
        title: 'Race day',
        tasks: [task('t8', 'Taper week', true), task('t9', 'Cross the finish line', true)],
      },
    ],
  },
  {
    id: 'pottery-studio',
    year: 2027,
    title: 'Open the Pottery Studio',
    intention: 'Turn the garden shed into a small working studio and sell a first collection.',
    milestones: [
      {
        id: 'm1',
        title: 'Clear the shed',
        tasks: [task('t1', 'Empty and sort contents', true), task('t2', 'Fix the roof leak', true), task('t3', 'Paint the walls', true)],
      },
      {
        id: 'm2',
        title: 'Wiring',
        tasks: [task('t4', 'Get electrician quote', true), task('t5', 'Install kiln circuit', true)],
      },
      {
        id: 'm3',
        title: 'Buy a kiln',
        tasks: [task('t6', 'Compare three models', true), task('t7', 'Order kiln', true), task('t8', 'First test firing')],
      },
      {
        id: 'm4',
        title: 'Wheel skills',
        tasks: [
          task('t9', 'Weekly evening class', true),
          task('t10', 'Centre 5 lb of clay'),
          task('t11', 'Throw a set of 6 cups'),
        ],
      },
      {
        id: 'm5',
        title: 'Glaze recipes',
        tasks: [task('t12', 'Mix 10 test tiles', true), task('t13', 'Pick a signature glaze'), task('t14', 'Log firing notes')],
      },
      {
        id: 'm6',
        title: 'Studio shelving',
        tasks: [task('t15', 'Build drying racks', true), task('t16', 'Label clay bins')],
      },
      {
        id: 'm7',
        title: 'First collection',
        tasks: [task('t17', 'Design 4 forms'), task('t18', 'Make 24 pieces'), task('t19', 'Photograph the set')],
      },
      {
        id: 'm8',
        title: 'Online shop',
        tasks: [task('t20', 'Choose a platform'), task('t21', 'Write product pages')],
      },
      {
        id: 'm9',
        title: 'Open studio day',
        tasks: [task('t22', 'Pick a date'), task('t23', 'Invite neighbours')],
      },
    ],
  },
  {
    id: 'conversational-portuguese',
    year: 2028,
    title: 'Speak Portuguese',
    intention: 'Hold an easy hour-long conversation with family in Porto.',
    milestones: [
      {
        id: 'm1',
        title: 'Daily practice',
        tasks: [task('t1', '15 minutes every morning'), task('t2', 'Find a language app')],
      },
      {
        id: 'm2',
        title: 'Tutor sessions',
        tasks: [task('t3', 'Book a weekly tutor')],
      },
      {
        id: 'm3',
        title: 'Trip to Porto',
        tasks: [task('t4', 'Choose travel dates'), task('t5', 'Order only in Portuguese')],
      },
    ],
  },
]

export function getGoal(id: string) {
  return GOALS.find((goal) => goal.id === id)
}

export function getGoalByYear(year: number) {
  return GOALS.find((goal) => goal.year === year)
}

export function getAdjacentGoals(id: string) {
  const index = GOALS.findIndex((goal) => goal.id === id)
  return {
    index,
    prev: index > 0 ? GOALS[index - 1] : undefined,
    next: index < GOALS.length - 1 ? GOALS[index + 1] : undefined,
  }
}

export function getWeekTasks(week?: WeekPlan): Task[] {
  if (!week) return []
  return [...week.tasks, ...(week.days ?? []).flatMap((d) => d.tasks)]
}

export function milestoneProgress(milestone: Milestone) {
  const allTasks = [
    ...milestone.tasks,
    ...(milestone.weeks ?? []).flatMap((w) => getWeekTasks(w)),
  ]
  if (allTasks.length === 0) return 0
  const done = allTasks.filter((t) => t.done).length
  return Math.round((done / allTasks.length) * 100)
}

export function monthlyGoalsProgress(milestone: Milestone) {
  const goals = milestone.monthlyGoals ?? []
  if (goals.length === 0) return 0
  const done = goals.filter((g) => g.done).length
  return Math.round((done / goals.length) * 100)
}

export function weekProgress(week?: WeekPlan) {
  const allTasks = getWeekTasks(week)
  if (allTasks.length === 0) return 0
  const done = allTasks.filter((t) => t.done).length
  return Math.round((done / allTasks.length) * 100)
}

export function dayProgress(day: DayPlan) {
  if (day.tasks.length === 0) return 0
  const done = day.tasks.filter((t) => t.done).length
  return Math.round((done / day.tasks.length) * 100)
}

export function goalProgress(goal: Goal) {
  const tasks = goal.milestones.flatMap((m) => [
    ...m.tasks,
    ...(m.weeks ?? []).flatMap((w) => getWeekTasks(w)),
  ])
  if (tasks.length === 0) return 0
  return Math.round((tasks.filter((t) => t.done).length / tasks.length) * 100)
}

/** Replace a branch's name, leaving its leaves (and their progress) untouched. */
export function renameMilestone(goal: Goal, milestoneId: string, title: string): Goal {
  const trimmed = title.trim()
  if (!trimmed) return goal
  return {
    ...goal,
    milestones: goal.milestones.map((m) => (m.id === milestoneId ? { ...m, title: trimmed.slice(0, 60) } : m)),
  }
}

/** Remove a branch together with every leaf hanging off it. The branch slots stay put. */
export function deleteMilestone(goal: Goal, milestoneId: string): Goal {
  if (goal.milestones.length <= 1) return goal
  return { ...goal, milestones: goal.milestones.filter((m) => m.id !== milestoneId) }
}

const WEEK_DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const WEEK_DAY_IDS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']

export function createDefaultWeekDays(): DayPlan[] {
  return WEEK_DAY_IDS.map((id, i) => ({ id, title: WEEK_DAY_NAMES[i], tasks: [] }))
}

function updateWeek(
  goal: Goal,
  milestoneId: string,
  weekId: string,
  updater: (week: WeekPlan) => WeekPlan,
): Goal {
  return {
    ...goal,
    milestones: goal.milestones.map((m) => {
      if (m.id !== milestoneId) return m
      const weeks = m.weeks ?? []
      const exists = weeks.some((w) => w.id === weekId)
      const baseWeeks = exists
        ? weeks
        : [...weeks, { id: weekId, title: weekId.replace(/^w(\d+)$/, 'Week $1'), tasks: [] }]
      return {
        ...m,
        weeks: baseWeeks.map((w) => (w.id === weekId ? updater(w) : w)),
      }
    }),
  }
}

export function addMonthlyGoal(goal: Goal, milestoneId: string, id: string, title: string): Goal {
  const trimmed = title.trim()
  if (!trimmed) return goal
  return {
    ...goal,
    milestones: goal.milestones.map((m) =>
      m.id === milestoneId
        ? {
            ...m,
            monthlyGoals: [...(m.monthlyGoals ?? []), { id, title: trimmed.slice(0, 60), done: false }],
          }
        : m,
    ),
  }
}

export function toggleMonthlyGoal(goal: Goal, milestoneId: string, monthlyGoalId: string): Goal {
  return {
    ...goal,
    milestones: goal.milestones.map((m) =>
      m.id === milestoneId
        ? {
            ...m,
            monthlyGoals: (m.monthlyGoals ?? []).map((g) =>
              g.id === monthlyGoalId ? { ...g, done: !g.done } : g,
            ),
          }
        : m,
    ),
  }
}

export function deleteMonthlyGoal(goal: Goal, milestoneId: string, monthlyGoalId: string): Goal {
  return {
    ...goal,
    milestones: goal.milestones.map((m) =>
      m.id === milestoneId
        ? { ...m, monthlyGoals: (m.monthlyGoals ?? []).filter((g) => g.id !== monthlyGoalId) }
        : m,
    ),
  }
}

export function renameMonthlyGoal(goal: Goal, milestoneId: string, monthlyGoalId: string, title: string): Goal {
  const trimmed = title.trim()
  if (!trimmed) return goal
  return {
    ...goal,
    milestones: goal.milestones.map((m) =>
      m.id === milestoneId
        ? {
            ...m,
            monthlyGoals: (m.monthlyGoals ?? []).map((g) =>
              g.id === monthlyGoalId ? { ...g, title: trimmed.slice(0, 60) } : g,
            ),
          }
        : m,
    ),
  }
}

export function setWeekTaskMode(goal: Goal, milestoneId: string, weekId: string, mode: WeekTaskMode): Goal {
  return updateWeek(goal, milestoneId, weekId, (w) => ({ ...w, mode }))
}

export function addWeekTask(goal: Goal, milestoneId: string, weekId: string, id: string, title: string): Goal {
  const trimmed = title.trim()
  if (!trimmed) return goal
  return updateWeek(goal, milestoneId, weekId, (w) => ({
    ...w,
    tasks: [...w.tasks, { id, title: trimmed.slice(0, 60), done: false }],
  }))
}

export function toggleWeekTask(goal: Goal, milestoneId: string, weekId: string, taskId: string): Goal {
  return updateWeek(goal, milestoneId, weekId, (w) => ({
    ...w,
    tasks: w.tasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t)),
  }))
}

export function deleteWeekTask(goal: Goal, milestoneId: string, weekId: string, taskId: string): Goal {
  return updateWeek(goal, milestoneId, weekId, (w) => ({
    ...w,
    tasks: w.tasks.filter((t) => t.id !== taskId),
  }))
}

export function addWeekDayTask(
  goal: Goal,
  milestoneId: string,
  weekId: string,
  dayId: string,
  id: string,
  title: string,
): Goal {
  const trimmed = title.trim()
  if (!trimmed) return goal
  return updateWeek(goal, milestoneId, weekId, (w) => {
    const days = w.days && w.days.length > 0 ? w.days : createDefaultWeekDays()
    return {
      ...w,
      days: days.map((d) =>
        d.id === dayId ? { ...d, tasks: [...d.tasks, { id, title: trimmed.slice(0, 60), done: false }] } : d,
      ),
    }
  })
}

export function toggleWeekDayTask(
  goal: Goal,
  milestoneId: string,
  weekId: string,
  dayId: string,
  taskId: string,
): Goal {
  return updateWeek(goal, milestoneId, weekId, (w) => ({
    ...w,
    days: (w.days ?? []).map((d) =>
      d.id === dayId
        ? { ...d, tasks: d.tasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t)) }
        : d,
    ),
  }))
}

export function deleteWeekDayTask(
  goal: Goal,
  milestoneId: string,
  weekId: string,
  dayId: string,
  taskId: string,
): Goal {
  return updateWeek(goal, milestoneId, weekId, (w) => ({
    ...w,
    days: (w.days ?? []).map((d) =>
      d.id === dayId ? { ...d, tasks: d.tasks.filter((t) => t.id !== taskId) } : d,
    ),
  }))
}
