import { doneCount, isDayDone, type CompletedSets } from '../domain/progress'
import { getDay, getPhase, TOTAL_DAYS } from '../domain/schedule'
import './Header.css'

interface Props {
  day: number
  done: CompletedSets
  onSelectDay: (day: number) => void
  onOpenProgress: () => void
}

export function Header({ day, done, onSelectDay, onOpenProgress }: Props) {
  const info = getDay(day)
  const count = doneCount(done, day)
  return (
    <header className="header">
      <div className="header__row">
        <button className="header__arrow" disabled={day <= 1} onClick={() => onSelectDay(day - 1)} aria-label="Día anterior">‹</button>
        <button className="header__title" onClick={onOpenProgress}>
          <strong>Día {day}<span> / {TOTAL_DAYS}</span>{isDayDone(done, day) && <em> ✓</em>}</strong>
          <small>{getPhase(day).chip} · {info.block}{info.deload && ' · Descarga'} · ~{info.minutes} min</small>
        </button>
        <button className="header__arrow" disabled={day >= TOTAL_DAYS} onClick={() => onSelectDay(day + 1)} aria-label="Día siguiente">›</button>
      </div>
      <div className="header__bar" role="progressbar" aria-label="Ejercicios completados" aria-valuenow={count} aria-valuemax={info.exercises.length}>
        {info.exercises.map((p, i) => <i key={p.exercise.id} className={i < count ? 'on' : ''} />)}
      </div>
    </header>
  )
}
