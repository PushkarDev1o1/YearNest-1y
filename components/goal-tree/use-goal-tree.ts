'use client'

import { useEffect, useReducer, useState } from 'react'
import { MAX_BRANCHES, deleteMilestone, renameMilestone, type Goal } from '@/lib/goals'

type Action =
  | { type: 'hydrate'; goal: Goal }
  | { type: 'add-milestone'; id: string; title: string }
  | { type: 'add-task'; milestoneId: string; id: string; title: string }
  | { type: 'toggle-task'; milestoneId: string; taskId: string }
  | { type: 'delete-task'; milestoneId: string; taskId: string }
  | { type: 'rename-milestone'; milestoneId: string; title: string }
  | { type: 'delete-milestone'; milestoneId: string }

const reducer = (goal: Goal, action: Action): Goal => {
  switch (action.type) {
    case 'hydrate':
      return action.goal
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
    case 'delete-task':
      return {
        ...goal,
        milestones: goal.milestones.map((m) =>
          m.id === action.milestoneId
            ? { ...m, tasks: m.tasks.filter((t) => t.id !== action.taskId) }
            : m,
        ),
      }
    case 'rename-milestone':
      return renameMilestone(goal, action.milestoneId, action.title)
    case 'delete-milestone':
      return deleteMilestone(goal, action.milestoneId)
  }
}

export function useGoalTree(initial: Goal) {
  const storageKey = `yearnest:goal:${initial.id}`
  const [goal, dispatch] = useReducer(reducer, initial)
  const [isHydrated, setIsHydrated] = useState(false)

  // Load saved edits from this browser before the first paint of the tree.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      if (saved) {
        const parsed = JSON.parse(saved) as Goal
        if (parsed && Array.isArray(parsed.milestones) && parsed.milestones.length > 0) {
          dispatch({ type: 'hydrate', goal: parsed })
        }
      }
    } catch {
      // Corrupt or unavailable storage: keep the built-in tree.
    }
    setIsHydrated(true)
  }, [storageKey])

  // Persist every edit so it survives a page refresh.
  useEffect(() => {
    if (!isHydrated) return
    try {
      localStorage.setItem(storageKey, JSON.stringify(goal))
    } catch {
      // Storage full or blocked: edits still work for the session.
    }
  }, [goal, isHydrated, storageKey])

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
    deleteTask: (milestoneId: string, taskId: string) => dispatch({ type: 'delete-task', milestoneId, taskId }),
    renameMilestone: (milestoneId: string, title: string) =>
      dispatch({ type: 'rename-milestone', milestoneId, title }),
    deleteMilestone: (milestoneId: string) => dispatch({ type: 'delete-milestone', milestoneId }),
  }
}

export type GoalTreeApi = ReturnType<typeof useGoalTree>