export type ExerciseId =
  | 'press' | 'row' | 'curl' | 'triceps' | 'lateral'
  | 'front_raise' | 'hammer_curl' | 'rear_delt' | 'pullover' | 'ems'
  | 'arnold_press' | 'plate_press' | 'scaption' | 'plate_triceps' | 'plate_twist' | 'reverse_row' | 'zottman_curl' | 'external_rotation' | 'shrug' | 'plate_halo'

export interface Exercise {
  id: ExerciseId
  title: string
  muscle: string
  /** Peso a usar; null si no lleva. */
  load: string | null
  tempo: string
  restSeries: number
  restNextExercise: number
  prescriptionUnit: string
  shortTag: string
  videoUrl: string | null
  isEms: boolean
  note: { tone: string; title: string; text: string } | null
  instructions: string[]
  mistake: string
}
