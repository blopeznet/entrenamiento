import { doneCount, isDayDone, type CompletedSets } from '../domain/progress'
import { SCHEDULE, TOTAL_DAYS } from '../domain/schedule'
import { MigrateCard } from './MigrateCard'
import './ProgressView.css'

interface Props {
  day: number
  done: CompletedSets
  onSelectDay: (day: number) => void
  onApply: (count: number) => void
  onUndo?: () => void
}

export function ProgressView({ day, done, onSelectDay, onApply, onUndo }: Props) {
  const completed = SCHEDULE.filter((d) => isDayDone(done, d.day)).length
  const firstPending = SCHEDULE.findIndex((d) => !isDayDone(done, d.day))
  const streak = firstPending === -1 ? TOTAL_DAYS : firstPending

  // Sin progreso todavía: la migración va primero
  const card = <MigrateCard key={streak} initial={streak} onApply={onApply} onUndo={onUndo} />

  return (
    <section className="progress">
      <h2>{completed} de {TOTAL_DAYS} días <span>{Math.round((completed / TOTAL_DAYS) * 100)}%</span></h2>
      {completed === 0 && card}
      <div className="progress__grid">
        {SCHEDULE.map((d) => (
          <button key={d.day} aria-current={d.day === day}
            aria-label={`Día ${d.day}${isDayDone(done, d.day) ? ', completado' : ''}`}
            className={`${isDayDone(done, d.day) ? 'ok' : doneCount(done, d.day) ? 'part' : ''} ${d.day === day ? 'on' : ''}`}
            onClick={() => onSelectDay(d.day)}>
            {d.day}
          </button>
        ))}
      </div>
      {completed > 0 && card}
    </section>
  )
}
