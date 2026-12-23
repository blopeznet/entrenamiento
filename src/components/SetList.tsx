import type { PlannedExercise } from '../domain/schedule'
import './SetList.css'

function detail({ exercise, reps }: PlannedExercise) {
  if (exercise.isEms) return '15–20 min en reposo'
  if (exercise.id === 'triceps') return `${reps} der + ${reps} izq`
  if (exercise.id === 'plate_twist') return `${reps} der + ${reps} izq`
  if (exercise.id === 'plate_halo') return `${reps} + ${reps} (cada sentido)`
  if (exercise.id === 'row') return `${reps} reps (2 brazos)`
  return `${reps} reps`
}

interface Props {
  planned: PlannedExercise
  sets: boolean[]
  onToggle: (index: number) => void
}

export function SetList({ planned, sets, onToggle }: Props) {
  const next = sets.indexOf(false)
  return (
    <ul className="sets">
      {sets.map((on, i) => (
        <li key={i}>
          <button className={`set ${on ? 'set--done' : i === next ? 'set--next' : ''}`} aria-pressed={on} onClick={() => onToggle(i)}>
            <span>
              <b>{planned.exercise.isEms ? 'Sesión EMS' : `Serie ${i + 1}`}</b>
              <small>{detail(planned)}</small>
            </span>
            <i aria-hidden>✓</i>
          </button>
        </li>
      ))}
    </ul>
  )
}
