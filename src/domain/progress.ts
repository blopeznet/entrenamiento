import { getDay, TOTAL_DAYS } from './schedule'

export type CompletedSets = Record<string, Record<string, boolean[]>>

/** Progreso persistido en localStorage. */
export interface Progress {
  currentDay: number
  currentExIndex: number
  viewMode: 'step' | 'over'
  completedSets: CompletedSets
}

export const STORAGE_KEY = 'rutina_sentada_60d_v1'

export const INITIAL: Progress = { currentDay: 1, currentExIndex: 0, viewMode: 'step', completedSets: {} }

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))

export function parseProgress(raw: string | null): Progress {
  try {
    const p = JSON.parse(raw ?? 'null')
    if (!p || typeof p !== 'object') return INITIAL
    const currentDay = clamp(Math.trunc(Number(p.currentDay)) || 1, 1, TOTAL_DAYS)
    return {
      currentDay,
      currentExIndex: clamp(Math.trunc(Number(p.currentExIndex)) || 0, 0, getDay(currentDay).exercises.length - 1),
      viewMode: p.viewMode === 'over' || p.viewMode === 'overview' ? 'over' : 'step',
      completedSets: p.completedSets && typeof p.completedSets === 'object' ? p.completedSets : {},
    }
  } catch {
    return INITIAL
  }
}

export function getSets(done: CompletedSets, day: number, i: number): boolean[] {
  const { exercise, sets } = getDay(day).exercises[i]
  const stored = done[day]?.[exercise.id]
  return Array.isArray(stored) && stored.length === sets ? stored : new Array<boolean>(sets).fill(false)
}

export const isExerciseDone = (done: CompletedSets, day: number, i: number) =>
  getSets(done, day, i).every(Boolean)

export const doneCount = (done: CompletedSets, day: number) =>
  getDay(day).exercises.filter((_, i) => isExerciseDone(done, day, i)).length

export const isDayDone = (done: CompletedSets, day: number) =>
  doneCount(done, day) === getDay(day).exercises.length

export function setSets(state: Progress, day: number, i: number, value: boolean[]): Progress {
  const { id } = getDay(day).exercises[i].exercise
  return {
    ...state,
    completedSets: { ...state.completedSets, [day]: { ...state.completedSets[day], [id]: value } },
  }
}

export function resetDay(state: Progress, day: number): Progress {
  const completedSets = { ...state.completedSets }
  delete completedSets[day]
  return { ...state, currentExIndex: 0, completedSets }
}

const fullDay = (day: number) =>
  Object.fromEntries(getDay(day).exercises.map((p) => [p.exercise.id, new Array<boolean>(p.sets).fill(true)]))

/**
 * Deja el plan en "llevo `count` días": 1..count hechos, el siguiente conserva
 * lo que tuviera y los posteriores quedan sin marcar.
 */
export function completeThrough(state: Progress, count: number): Progress {
  const n = clamp(Math.trunc(count) || 0, 0, TOTAL_DAYS)
  const completedSets: CompletedSets = {}
  for (let day = 1; day <= n; day++) completedSets[day] = fullDay(day)
  const next = n + 1
  if (next <= TOTAL_DAYS && state.completedSets[next] && !isDayDone(state.completedSets, next)) {
    completedSets[next] = state.completedSets[next]
  }
  return { ...state, currentDay: Math.min(next, TOTAL_DAYS), currentExIndex: 0, completedSets }
}
