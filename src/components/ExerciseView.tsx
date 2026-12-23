import { getSets, isDayDone, isExerciseDone, type CompletedSets } from '../domain/progress'
import { getDay, TOTAL_DAYS } from '../domain/schedule'
import { SetList } from './SetList'
import { Technique } from './Technique'
import './ExerciseView.css'

interface Props {
  day: number
  index: number
  done: CompletedSets
  onToggleSet: (set: number) => void
  onSelectExercise: (index: number) => void
  onNextDay: () => void
}

export function ExerciseView({ day, index, done, onToggleSet, onSelectExercise, onNextDay }: Props) {
  const { exercises } = getDay(day)
  const planned = exercises[index]
  const { exercise } = planned

  return (
    <article className="exercise">
      {isDayDone(done, day) && day < TOTAL_DAYS && (
        <button className="btn btn--primary" onClick={onNextDay}>Día {day} completado · Ir al día {day + 1} →</button>
      )}
      <nav className="exercise__steps" aria-label="Ejercicios del día">
        {exercises.map((p, i) => (
          <button key={p.exercise.id} className={`${i === index ? 'on' : ''} ${isExerciseDone(done, day, i) ? 'ok' : ''}`}
            aria-current={i === index} aria-label={p.exercise.title} onClick={() => onSelectExercise(i)}>
            {isExerciseDone(done, day, i) ? '✓' : i + 1}
          </button>
        ))}
      </nav>
      <div className="exercise__head">
        <div>
          <h1>{exercise.title}</h1>
          <p>{exercise.muscle}</p>
          {planned.load && <p><b>🏋️ {planned.load}</b></p>}
        </div>
        <div className="exercise__rx">
          <b>{exercise.isEms ? '15–20' : `${planned.sets}×${planned.reps}`}</b>
          <small>{exercise.isEms ? 'min' : exercise.prescriptionUnit}</small>
        </div>
      </div>
      {exercise.note && <p className={`note note--${exercise.note.tone}`}><b>{exercise.note.title}.</b> {exercise.note.text}</p>}
      <SetList planned={planned} sets={getSets(done, day, index)} onToggle={onToggleSet} />
      <Technique key={exercise.id} exercise={exercise} />
    </article>
  )
}
