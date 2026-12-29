'use client'

import { useEffect, useReducer, useState } from 'react'
import {
  MAX_BRANCHES,
  addMonthlyGoal,
  addWeekDayTask,
  addWeekTask,
  deleteMilestone,
  deleteMonthlyGoal,
  deleteWeekDayTask,
  deleteWeekTask,
  renameMilestone,
  renameMonthlyGoal,
  setWeekTaskMode,
  toggleMonthlyGoal,
  toggleWeekDayTask,
  toggleWeekTask,
  type Goal,
  type WeekTaskMode,
} from '@/lib/goals'

type Action =
  | { type: 'hydrate'; goal: Goal }
  | { type: 'add-milestone'; id: string; title: string }
  | { type: 'add-task'; milestoneId: string; id: string; title: string }
  | { type: 'toggle-task'; milestoneId: string; taskId: string }
  | { type: 'delete-task'; milestoneId: string; taskId: string }
  | { type: 'rename-milestone'; milestoneId: string; title: string }
  | { type: 'delete-milestone'; milestoneId: string }
  | { type: 'add-monthly-goal'; milestoneId: string; id: string; title: string }
  | { type: 'toggle-monthly-goal'; milestoneId: string; monthlyGoalId: string }
  | { type: 'delete-monthly-goal'; milestoneId: string; monthlyGoalId: string }
  | { type: 'rename-monthly-goal'; milestoneId: string; monthlyGoalId: string; title: string }
  | { type: 'set-week-mode'; milestoneId: string; weekId: string; mode: WeekTaskMode }
  | { type: 'add-week-task'; milestoneId: string; weekId: string; id: string; title: string }
  | { type: 'toggle-week-task'; milestoneId: string; weekId: string; taskId: string }
  | { type: 'delete-week-task'; milestoneId: string; weekId: string; taskId: string }
  | { type: 'add-week-day-task'; milestoneId: string; weekId: string; dayId: string; id: string; title: string }
  | { type: 'toggle-week-day-task'; milestoneId: string; weekId: string; dayId: string; taskId: string }
  | { type: 'delete-week-day-task'; milestoneId: string; weekId: string; dayId: string; taskId: string }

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
    case 'add-monthly-goal':
      return addMonthlyGoal(goal, action.milestoneId, action.id, action.title)
    case 'toggle-monthly-goal':
      return toggleMonthlyGoal(goal, action.milestoneId, action.monthlyGoalId)
    case 'delete-monthly-goal':
      return deleteMonthlyGoal(goal, action.milestoneId, action.monthlyGoalId)
    case 'rename-monthly-goal':
      return renameMonthlyGoal(goal, action.milestoneId, action.monthlyGoalId, action.title)
    case 'set-week-mode':
      return setWeekTaskMode(goal, action.milestoneId, action.weekId, action.mode)
    case 'add-week-task':
      return addWeekTask(goal, action.milestoneId, action.weekId, action.id, action.title)
    case 'toggle-week-task':
      return toggleWeekTask(goal, action.milestoneId, action.weekId, action.taskId)
    case 'delete-week-task':
      return deleteWeekTask(goal, action.milestoneId, action.weekId, action.taskId)
    case 'add-week-day-task':
      return addWeekDayTask(goal, action.milestoneId, action.weekId, action.dayId, action.id, action.title)
    case 'toggle-week-day-task':
      return toggleWeekDayTask(goal, action.milestoneId, action.weekId, action.dayId, action.taskId)
    case 'delete-week-day-task':
      return deleteWeekDayTask(goal, action.milestoneId, action.weekId, action.dayId, action.taskId)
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
    addMonthlyGoal: (milestoneId: string, title: string) =>
      dispatch({ type: 'add-monthly-goal', milestoneId, id: crypto.randomUUID(), title }),
    toggleMonthlyGoal: (milestoneId: string, monthlyGoalId: string) =>
      dispatch({ type: 'toggle-monthly-goal', milestoneId, monthlyGoalId }),
    deleteMonthlyGoal: (milestoneId: string, monthlyGoalId: string) =>
      dispatch({ type: 'delete-monthly-goal', milestoneId, monthlyGoalId }),
    renameMonthlyGoal: (milestoneId: string, monthlyGoalId: string, title: string) =>
      dispatch({ type: 'rename-monthly-goal', milestoneId, monthlyGoalId, title }),
    setWeekMode: (milestoneId: string, weekId: string, mode: WeekTaskMode) =>
      dispatch({ type: 'set-week-mode', milestoneId, weekId, mode }),
    addWeekTask: (milestoneId: string, weekId: string, title: string) =>
      dispatch({ type: 'add-week-task', milestoneId, weekId, id: crypto.randomUUID(), title }),
    toggleWeekTask: (milestoneId: string, weekId: string, taskId: string) =>
      dispatch({ type: 'toggle-week-task', milestoneId, weekId, taskId }),
    deleteWeekTask: (milestoneId: string, weekId: string, taskId: string) =>
      dispatch({ type: 'delete-week-task', milestoneId, weekId, taskId }),
    addWeekDayTask: (milestoneId: string, weekId: string, dayId: string, title: string) =>
      dispatch({ type: 'add-week-day-task', milestoneId, weekId, dayId, id: crypto.randomUUID(), title }),
    toggleWeekDayTask: (milestoneId: string, weekId: string, dayId: string, taskId: string) =>
      dispatch({ type: 'toggle-week-day-task', milestoneId, weekId, dayId, taskId }),
    deleteWeekDayTask: (milestoneId: string, weekId: string, dayId: string, taskId: string) =>
      dispatch({ type: 'delete-week-day-task', milestoneId, weekId, dayId, taskId }),
  }
}

export type GoalTreeApi = ReturnType<typeof useGoalTree>