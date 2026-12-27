'use client'

import { useReducer } from 'react'
import { MAX_BRANCHES, type Goal } from '@/lib/goals'

type Action =
  | { type: 'add-milestone'; id: string; title: string }
  | { type: 'add-task'; milestoneId: string; id: string; title: string }
  | { type: 'toggle-task'; milestoneId: string; taskId: string }

function reducer(goal: Goal, action: Action): Goal {
  switch (action.type) {
    case 'add-milestone':
      if (goal.milestones.length >= MAX_BRANCHES) return goal
      return { ...goal, milestones: [...goal.milestones, { id: action.id, title: action.title, tasks: [] }] }
    case 'add-task':
      return {
        ...goal,
        milestones: goal.milestones.map((m) =>
          m.id === action.milestoneId
            ? { ...m, tasks: [...m.tasks, { id: action.id, title: action.title, done: false }] }
            : m,
        ),
      }
    case 'toggle-task':
      return {
        ...goal,
        milestones: goal.milestones.map((m) =>
          m.id === action.milestoneId
            ? { ...m, tasks: m.tasks.map((t) => (t.id === action.taskId ? { ...t, done: !t.done } : t)) }
            : m,
        ),
      }
  }
}

export function useGoalTree(initial: Goal) {
  const [goal, dispatch] = useReducer(reducer, initial)

  return {
    goal,
    canAddMilestone: goal.milestones.length < MAX_BRANCHES,
    addMilestone: (title: string) => {
      const id = crypto.randomUUID()
      dispatch({ type: 'add-milestone', id, title })
      return id
    },
    addTask: (milestoneId: string, title: string) =>
      dispatch({ type: 'add-task', milestoneId, id: crypto.randomUUID(), title }),
    toggleTask: (milestoneId: string, taskId: string) => dispatch({ type: 'toggle-task', milestoneId, taskId }),
  }
}

export type GoalTreeApi = ReturnType<typeof useGoalTree>
