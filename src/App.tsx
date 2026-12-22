import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { DayList } from './components/DayList'
import { ExerciseView } from './components/ExerciseView'
import { Header } from './components/Header'
import { ProgressView } from './components/ProgressView'
import { RestDock } from './components/RestDock'
import { SafetyNote } from './components/SafetyNote'
import { SettingsView } from './components/SettingsView'
import { Sheet } from './components/Sheet'
import { TabBar, type Tab } from './components/TabBar'
import { completeThrough, doneCount, getSets, isDayDone, isExerciseDone, resetDay, setSets, type Progress } from './domain/progress'
import { getDay, TOTAL_DAYS } from './domain/schedule'
import { useProgress } from './hooks/useProgress'
import { useTimer } from './hooks/useTimer'
import { useWakeLock } from './hooks/useWakeLock'

export function App() {
  const [progress, setProgress] = useProgress()
  const [tab, setTab] = useState<Tab>(progress.viewMode)
  const [sheet, setSheet] = useState<'finish' | 'reset' | null>(null)
  const [undo, setUndo] = useState<Progress>()
  const timer = useTimer()
  const bottom = useRef<HTMLDivElement>(null)

  const { currentDay: day, currentExIndex: index, completedSets: done } = progress
  const { exercises } = getDay(day)
  const { exercise } = exercises[index]
  const last = index === exercises.length - 1
  const pending = exercises.length - doneCount(done, day)

  useWakeLock(tab === 'step' || timer.running)

  const rest = exercise.isEms ? 900 : exercise.restSeries
  const { preload } = timer
  useEffect(() => preload(rest), [preload, rest, day, index])

  useEffect(() => {
    window.scrollTo(0, 0) // Chrome devuelve una promesa: no retornarla como cleanup
  }, [tab, day, index])

  // El contenido reserva el alto real de la barra inferior
  useLayoutEffect(() => {
    const el = bottom.current!
    const observer = new ResizeObserver(() => document.documentElement.style.setProperty('--bottom', `${el.offsetHeight}px`))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const changeTab = (next: Tab) => {
    setTab(next)
    if (next === 'step' || next === 'over') setProgress((p) => ({ ...p, viewMode: next }))
  }
  const selectExercise = (i: number) => setProgress((p) => ({ ...p, currentExIndex: i }))
  const selectDay = (d: number) => {
    setSheet(null)
    setProgress((p) => ({ ...p, currentDay: d, currentExIndex: 0 }))
  }

  const apply = (next: Progress, i: number) => {
    setProgress(next)
    if (!isDayDone(done, day) && isExerciseDone(next.completedSets, day, i) && isDayDone(next.completedSets, day)) setSheet('finish')
  }

  const toggleSet = (s: number) => {
    const sets = [...getSets(done, day, index)]
    sets[s] = !sets[s]
    if (sets[s] && !exercise.isEms) timer.start(sets.every(Boolean) ? exercise.restNextExercise : exercise.restSeries)
    apply(setSets(progress, day, index, sets), index)
  }

  const toggleAll = (i: number) => {
    const sets = getSets(done, day, i)
    const value = !sets.every(Boolean)
    apply(setSets(progress, day, i, sets.map(() => value)), i)
  }

  return (
    <div className="app">
      <Header day={day} done={done} onSelectDay={selectDay} onOpenProgress={() => changeTab('progress')} />

      <main className="app__main">
        {tab === 'step' && (
          <>
            {index === 0 && <SafetyNote />}
            <ExerciseView day={day} index={index} done={done} onToggleSet={toggleSet} onSelectExercise={selectExercise} onNextDay={() => selectDay(day + 1)} />
          </>
        )}
        {tab === 'over' && (
          <DayList day={day} done={done} onToggleAll={toggleAll} onReset={() => setSheet('reset')}
            onOpen={(i) => { selectExercise(i); changeTab('step') }} />
        )}
        {tab === 'progress' && (
          <ProgressView day={day} done={done}
            onSelectDay={(d) => { selectDay(d); changeTab('step') }}
            onApply={(n) => { setUndo(progress); setProgress(completeThrough(progress, n)) }}
            onUndo={undo && (() => { setProgress(undo); setUndo(undefined) })} />
        )}
        {tab === 'settings' && <SettingsView progress={progress} />}
      </main>

      <div className="app__bottom" ref={bottom}>
        {tab === 'step' && (
          <RestDock timer={timer} ems={exercise.isEms} canGoBack={index > 0}
            nextLabel={last ? `Finalizar día ${day} ✓` : 'Siguiente →'}
            nextReady={isExerciseDone(done, day, index)}
            onBack={() => selectExercise(index - 1)}
            onNext={() => (last ? setSheet('finish') : selectExercise(index + 1))} />
        )}
        <TabBar tab={tab} onChange={changeTab} />
      </div>

      {sheet === 'finish' && (
        <Sheet title={pending ? `Faltan ${pending} ejercicio${pending > 1 ? 's' : ''}` : `🏆 ¡Día ${day} completado!`} onClose={() => setSheet(null)}>
          <p>{pending ? 'Márcalos para dar el día por hecho.' : 'Buen trabajo.'}</p>
          {pending ? (
            <button className="btn btn--primary" onClick={() => { setSheet(null); changeTab('over') }}>Ver pendientes</button>
          ) : (
            day < TOTAL_DAYS && <button className="btn btn--primary" onClick={() => selectDay(day + 1)}>Preparar día {day + 1} →</button>
          )}
          <button className="btn" onClick={() => setSheet(null)}>Cerrar</button>
        </Sheet>
      )}

      {sheet === 'reset' && (
        <Sheet title={`¿Reiniciar día ${day}?`} onClose={() => setSheet(null)}>
          <p>Se borran las series marcadas de este día.</p>
          <button className="btn btn--danger" onClick={() => { setProgress((p) => resetDay(p, day)); setSheet(null) }}>Sí, reiniciar</button>
          <button className="btn" onClick={() => setSheet(null)}>Cancelar</button>
        </Sheet>
      )}
    </div>
  )
}
