import { EXERCISES } from '../data/exercises'
import type { Exercise, ExerciseId } from '../data/types'

export const TOTAL_DAYS = 60

export interface PlannedExercise {
  exercise: Exercise
  sets: number
  reps: number
}

export interface Day {
  day: number
  block: string
  deload: boolean
  minutes: number
  exercises: PlannedExercise[]
}

const BASE: ExerciseId[] = ['press', 'row', 'curl', 'triceps', 'lateral', 'ems']
const BLOCK_A: ExerciseId[] = ['press', 'row', 'hammer_curl', 'triceps', 'front_raise', 'ems']
const BLOCK_B: ExerciseId[] = ['lateral', 'rear_delt', 'curl', 'pullover', 'press', 'ems']

/** [series, reps] de los primeros 14 días */
const FIRST_WEEKS = [
  [2, 10], [2, 12], [3, 12], [3, 14], [3, 15], [3, 16], [4, 15],
  [4, 16], [4, 18], [4, 18], [4, 20], [4, 20], [4, 22], [4, 24],
]

function baseVolume(day: number): [number, number] {
  if (day <= 14) return FIRST_WEEKS[day - 1] as [number, number]
  if (day <= 30) {
    const step = Math.floor((day - 15) / 4)
    return [3 + Math.min(1, Math.floor(step / 2)), 14 + step * 2]
  }
  if (day <= 45) return [4, 16 + Math.floor((day - 31) / 4) * 2]
  return [4, 18 + Math.floor((day - 46) / 4) * 2]
}

function buildDay(day: number): Day {
  const ids = day <= 14 ? BASE : day % 2 === 1 ? BLOCK_A : BLOCK_B
  const deload = day % 10 === 0
  let [sets, reps] = baseVolume(day)
  if (deload) {
    sets = Math.max(2, sets - 1)
    reps = Math.max(10, reps - 4)
  }

  const exercises = ids.map((id, i): PlannedExercise => {
    const exercise = EXERCISES[id]
    if (exercise.isEms) return { exercise, sets: 1, reps: 1 }
    return {
      exercise,
      sets: i === 4 && sets > 2 ? sets - 1 : sets,
      reps: Math.max(10, reps + (i >= 2 ? -2 : 0)),
    }
  })

  const totalSets = exercises.reduce((n, p) => n + (p.exercise.isEms ? 0 : p.sets), 0)

  return {
    day,
    block: day <= 14 ? 'Base 14d' : day % 2 === 1 ? 'Bloque A' : 'Bloque B',
    deload,
    minutes: Math.max(12, Math.round(totalSets * 1.45 + 5)),
    exercises,
  }
}

export const SCHEDULE: Day[] = Array.from({ length: TOTAL_DAYS }, (_, i) => buildDay(i + 1))

export const getDay = (day: number): Day => SCHEDULE[day - 1]

export function getPhase(day: number) {
  if (day <= 14)
    return { chip: 'Mes 1 · Adaptación', title: 'Días 1–14: toma de contacto y control excéntrico (3s)', desc: 'Base con mancuernas de 2,5 kg: construye tolerancia articular y hábito diario sin forzar.' }
  if (day <= 30)
    return { chip: 'Mes 1 · Consolidación', title: 'Días 15–30: rotación A/B y resistencia muscular', desc: 'Alternamos ejercicios y aumentamos repeticiones/series con técnica estricta.' }
  if (day <= 45)
    return { chip: 'Mes 2 · Progresión', title: 'Días 31–45: mayor densidad y ángulos sentados', desc: 'Elevaciones frontales, curl martillo y pájaro con control pausado.' }
  return { chip: 'Mes 2 · Refuerzo final', title: 'Días 46–60: culminación del ciclo', desc: 'Consolidamos tren superior y core sin cargar las piernas.' }
}
