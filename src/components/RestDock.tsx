import { useState } from 'react'
import type { Timer } from '../hooks/useTimer'
import './RestDock.css'

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

interface Props {
  timer: Timer
  ems: boolean
  canGoBack: boolean
  nextLabel: string
  nextReady: boolean
  onBack: () => void
  onNext: () => void
}

export function RestDock({ timer, ems, canGoBack, nextLabel, nextReady, onBack, onNext }: Props) {
  const [presets, setPresets] = useState(false)
  const { left, total, running } = timer
  const finished = !running && left === 0
  const status = running ? (total >= 300 ? 'Sesión EMS' : 'Descansando') : finished ? '¡Tiempo!' : left < total ? 'En pausa' : ems ? 'Sesión EMS' : 'Descanso'
  const options = ems ? [900, 1200] : [45, 60, 90]

  return (
    <div className={`dock ${running ? 'dock--run' : finished ? 'dock--fin' : ''}`}>
      <div className="dock__fill" style={{ transform: `scaleX(${total ? left / total : 0})` }} />
      {presets && (
        <div className="dock__presets">
          {options.map((s) => (
            <button key={s} onClick={() => { timer.start(s); setPresets(false) }}>{ems ? `${s / 60} min` : `${s} s`}</button>
          ))}
          <button onClick={timer.reset}>↺ Reiniciar</button>
        </div>
      )}
      <div className="dock__timer">
        <button className="dock__time" aria-expanded={presets} onClick={() => setPresets(!presets)}>
          <b>{mmss(left)}</b>
          <small aria-live="polite">{status} {presets ? '▾' : '▴'}</small>
        </button>
        {!ems && (
          <button className="dock__add" disabled={running && left <= 45} onClick={() => timer.start(45)} aria-label="Bajar descanso a 45 segundos">45 s</button>
        )}
        {!ems && <button className="dock__add" onClick={() => timer.add(15)}>+15</button>}
        <button className="dock__play" onClick={timer.toggle}>{running ? 'Pausar' : finished ? 'Repetir' : left < total ? 'Seguir' : 'Iniciar'}</button>
      </div>
      <div className="dock__nav">
        <button className="btn" disabled={!canGoBack} onClick={onBack} aria-label="Ejercicio anterior">←</button>
        <button className={`btn ${nextReady ? 'btn--primary' : ''}`} onClick={onNext}>{nextLabel}</button>
      </div>
    </div>
  )
}
