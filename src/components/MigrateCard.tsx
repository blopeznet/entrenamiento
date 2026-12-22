import { useState } from 'react'
import { TOTAL_DAYS } from '../domain/schedule'
import './MigrateCard.css'

interface Props {
  /** días completados seguidos desde el 1, para precargar el campo */
  initial: number
  onApply: (count: number) => void
  onUndo?: () => void
}

export function MigrateCard({ initial, onApply, onUndo }: Props) {
  const [count, setCount] = useState(initial)
  const set = (n: number) => setCount(Math.min(TOTAL_DAYS, Math.max(0, Math.trunc(n) || 0)))

  return (
    <form className="migrate" onSubmit={(e) => { e.preventDefault(); onApply(count) }}>
      <h2><label htmlFor="migrate">Días ya completados</label></h2>
      <p>Para ajustar tu progreso, por ejemplo al cambiar de dispositivo.</p>
      <div className="migrate__stepper">
        <button type="button" onClick={() => set(count - 1)} aria-label="Restar un día">−</button>
        <input id="migrate" type="number" inputMode="numeric" min={0} max={TOTAL_DAYS} value={count}
          onChange={(e) => set(e.target.valueAsNumber)} onFocus={(e) => e.target.select()} />
        <button type="button" onClick={() => set(count + 1)} aria-label="Sumar un día">+</button>
      </div>
      <p className="migrate__preview">
        {count === 0 ? 'Borrará todo el progreso.' : `Marcará como hechos los días 1–${count} y desmarcará los posteriores.`}
        {count < TOTAL_DAYS && ` Seguirás en el día ${count + 1}.`}
      </p>
      <button className="btn btn--primary">Aplicar</button>
      {onUndo && <button type="button" className="btn" onClick={onUndo}>Deshacer último cambio</button>}
    </form>
  )
}
