import { getSets, isExerciseDone, type CompletedSets } from '../domain/progress'
import { getDay, getPhase } from '../domain/schedule'
import './DayList.css'

interface Props {
  day: number
  done: CompletedSets
  onOpen: (index: number) => void
  onToggleAll: (index: number) => void
  onReset: () => void
}

export function DayList({ day, done, onOpen, onToggleAll, onReset }: Props) {
  const phase = getPhase(day)
  return (
    <section className="daylist">
      <header>
        <h2>{phase.title}</h2>
        <p>{phase.desc}{getDay(day).deload && ' Hoy toca sesión ligera de descarga.'}</p>
      </header>
      <ul>
        {getDay(day).exercises.map((p, i) => {
          const ok = isExerciseDone(done, day, i)
          const sets = getSets(done, day, i)
          return (
            <li key={p.exercise.id} className={ok ? 'ok' : ''}>
              <button className="daylist__open" onClick={() => onOpen(i)}>
                <b>{p.exercise.title}</b>
                <small>{p.exercise.isEms ? '15–20 min' : `${p.sets} × ${p.reps}`} {p.load && ` · ${p.load}`} · {sets.filter(Boolean).length}/{sets.length} hechas</small>
              </button>
              <button className="daylist__check" aria-pressed={ok} aria-label={`Marcar ${p.exercise.title} como hecho`} onClick={() => onToggleAll(i)}>✓</button>
            </li>
          )
        })}
      </ul>
      <button className="btn btn--danger" onClick={onReset}>↺ Reiniciar día {day}</button>
    </section>
  )
}
