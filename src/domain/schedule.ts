import { EXERCISES } from '../data/exercises'
import type { Exercise, ExerciseId } from '../data/types'

export const TOTAL_DAYS = 180

export interface PlannedExercise {
  exercise: Exercise
  sets: number
  reps: number
  load: string | null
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

/** Desde este día: plan largo con rotación semanal y peso creciente. */
export const STRENGTH_START = 35

const WEEK: { block: string; ids: ExerciseId[] }[] = [
  { block: 'Empuje', ids: ['arnold_press', 'plate_press', 'scaption', 'plate_triceps', 'ems'] },
  { block: 'Tirón', ids: ['reverse_row', 'zottman_curl', 'shrug', 'external_rotation', 'ems'] },
  { block: 'Core', ids: ['plate_twist', 'plate_halo', 'pullover', 'ems'] },
  { block: 'Empuje', ids: ['press', 'plate_press', 'arnold_press', 'plate_triceps', 'ems'] },
  { block: 'Tirón', ids: ['row', 'hammer_curl', 'reverse_row', 'shrug', 'ems'] },
  { block: 'Ligero', ids: ['lateral', 'rear_delt', 'curl', 'triceps', 'ems'] },
  { block: 'Recuperación', ids: ['external_rotation', 'scaption', 'ems'] },
]

/** Hasta qué día llega cada peso de mancuerna en los ejercicios principales. */
export const STAGES = [
  { from: 35, to: 60, kg: '5' },
  { from: 61, to: 90, kg: '5–6' },
  { from: 91, to: 120, kg: '7' },
  { from: 121, to: 150, kg: '8' },
  { from: 151, to: 180, kg: '9–10' },
]
const HEAVY: ExerciseId[] = ['arnold_press', 'press', 'reverse_row', 'row', 'zottman_curl', 'hammer_curl', 'shrug']
/** Hombro pequeño: 2,5 kg, como mucho 5. */
const SMALL: ExerciseId[] = ['scaption', 'external_rotation', 'lateral', 'rear_delt']

const stageOf = (day: number) => STAGES.find((s) => day <= s.to)!

function longDay(day: number): Day {
  const offset = day - STRENGTH_START
  const { block, ids } = WEEK[offset % 7]
  const deload = Math.floor(offset / 7) % 4 === 3
  const stage = stageOf(day)
  // Dentro de cada etapa suben las repeticiones; al subir peso vuelven a empezar.
  const step = Math.floor(((day - stage.from) / (stage.to - stage.from + 1)) * 4)
  let [sets, reps] = [[3, 8], [3, 10], [3, 12], [4, 10]][step]
  if (block === 'Core') sets = 3
  if (block === 'Ligero') [sets, reps] = [3, 12]
  if (deload) [sets, reps] = [2, 8]
  if (block === 'Recuperación') [sets, reps] = [2, 10]

  const exercises = ids.map((id): PlannedExercise => {
    const exercise = EXERCISES[id]
    if (exercise.isEms) return { exercise, sets: 1, reps: 1, load: null }
    const light = SMALL.includes(id) || block === 'Ligero'
    let load = exercise.load
    if (HEAVY.includes(id) && !light) load = `2 mancuernas de ${stage.kg} kg`
    else if (id === 'pullover') load = `1 mancuerna de ${stage.kg} kg`
    else if (SMALL.includes(id) && day > 90 && block !== 'Recuperación') load = '2 mancuernas de 2,5–5 kg'
    else if (id === 'curl' || id === 'triceps') load = exercise.load
    return { exercise, sets, reps: SMALL.includes(id) ? reps + 4 : reps, load }
  })

  return toDay(day, block, deload, exercises)
}

function toDay(day: number, block: string, deload: boolean, exercises: PlannedExercise[]): Day {
  const totalSets = exercises.reduce((n, p) => n + (p.exercise.isEms ? 0 : p.sets), 0)
  return { day, block, deload, minutes: Math.max(12, Math.round(totalSets * 1.45 + 5)), exercises }
}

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
  return [4, 16 + Math.floor((day - 31) / 4) * 2]
}

function buildDay(day: number): Day {
  if (day >= STRENGTH_START) return longDay(day)
  const odd = day % 2 === 1
  const ids = day <= 14 ? BASE : odd ? BLOCK_A : BLOCK_B
  const deload = day % 10 === 0
  let [sets, reps] = baseVolume(day)
  if (deload) {
    sets = Math.max(2, sets - 1)
    reps = Math.max(10, reps - 4)
  }

  const exercises = ids.map((id, i): PlannedExercise => {
    const exercise = EXERCISES[id]
    if (exercise.isEms) return { exercise, sets: 1, reps: 1, load: null }
    return {
      exercise,
      sets: i === 4 && sets > 2 ? sets - 1 : sets,
      reps: Math.max(10, reps + (i >= 2 ? -2 : 0)),
      load: exercise.load,
    }
  })

  return toDay(day, day <= 14 ? 'Base 14d' : `Bloque ${odd ? 'A' : 'B'}`, deload, exercises)
}

export const SCHEDULE: Day[] = Array.from({ length: TOTAL_DAYS }, (_, i) => buildDay(i + 1))

export const getDay = (day: number): Day => SCHEDULE[day - 1]

export function getPhase(day: number) {
  if (day <= 14)
    return { chip: 'Mes 1 · Adaptación', title: 'Días 1–14: toma de contacto y control excéntrico (3s)', desc: 'Base con mancuernas de 2,5 kg: construye tolerancia articular y hábito diario sin forzar.' }
  if (day <= 30)
    return { chip: 'Mes 1 · Consolidación', title: 'Días 15–30: rotación A/B y resistencia muscular', desc: 'Alternamos ejercicios y aumentamos repeticiones/series con técnica estricta.' }
  if (day < STRENGTH_START)
    return { chip: 'Mes 2 · Progresión', title: 'Días 31–34: mayor densidad y ángulos sentados', desc: 'Elevaciones frontales, curl martillo y pájaro con control pausado.' }
  const { from, to, kg } = stageOf(day)
  return { chip: `Fuerza · ${kg} kg`, title: `Días ${from}–${to}: mancuernas de ${kg} kg`, desc: 'Empuje, tirón, core, ligero y recuperación cada semana. Sube de peso solo si completas todo con técnica limpia; si no, repite el anterior.' }
}
