import { useCallback, useEffect, useRef, useState } from 'react'

interface TimerState {
  total: number
  left: number
  /** marca de fin en ms; null = parado. Sobrevive a que el móvil congele la pestaña */
  endsAt: number | null
}

let audio: AudioContext | undefined

/** iOS solo permite sonido si el contexto se crea/reanuda dentro de un toque. */
function unlockAudio() {
  try {
    audio ??= new AudioContext()
    if (audio.state !== 'running') void audio.resume()
  } catch {
    /* sin audio */
  }
}

function chime() {
  if (!audio) return
  const now = audio.currentTime
  ;[523.25, 659.25, 783.99].forEach((freq, i) => {
    const osc = audio!.createOscillator()
    const gain = audio!.createGain()
    const t = now + i * 0.18
    osc.frequency.value = freq
    gain.gain.setValueAtTime(0.001, t)
    gain.gain.exponentialRampToValueAtTime(0.25, t + 0.03)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45)
    osc.connect(gain).connect(audio!.destination)
    osc.start(t)
    osc.stop(t + 0.46)
  })
}

const run = (total: number, left: number): TimerState => ({ total, left, endsAt: Date.now() + left * 1000 })

export function useTimer(initial = 60) {
  const [t, setT] = useState<TimerState>({ total: initial, left: initial, endsAt: null })
  const running = t.endsAt !== null
  const endsAt = useRef(t.endsAt)
  endsAt.current = t.endsAt

  useEffect(() => {
    if (!running) return
    const tick = () => {
      if (endsAt.current === null) return
      const left = Math.max(0, Math.ceil((endsAt.current - Date.now()) / 1000))
      if (left === 0) {
        endsAt.current = null
        chime()
        navigator.vibrate?.([200, 100, 200])
      }
      setT((s) => (s.left === left ? s : { ...s, left, endsAt: left === 0 ? null : s.endsAt }))
    }
    const id = setInterval(tick, 250)
    return () => clearInterval(id)
  }, [running])

  const start = useCallback((seconds: number) => {
    unlockAudio()
    setT(run(seconds, seconds))
  }, [])

  const toggle = useCallback(() => {
    unlockAudio()
    setT((s) =>
      s.endsAt !== null
        ? { ...s, left: Math.max(0, Math.ceil((s.endsAt - Date.now()) / 1000)), endsAt: null }
        : run(s.total, s.left || s.total),
    )
  }, [])

  const reset = useCallback(() => setT((s) => ({ ...s, left: s.total, endsAt: null })), [])

  const add = useCallback((seconds: number) => {
    setT((s) => {
      const left = s.left + seconds
      return { total: Math.max(s.total, left), left, endsAt: s.endsAt === null ? null : s.endsAt + seconds * 1000 }
    })
  }, [])

  /** Cambia la duración por defecto sin pisar una cuenta en marcha o en pausa. */
  const preload = useCallback((seconds: number) => {
    setT((s) => (s.endsAt === null && (s.left === s.total || s.left === 0) ? { total: seconds, left: seconds, endsAt: null } : s))
  }, [])

  return { total: t.total, left: t.left, running, start, toggle, reset, add, preload }
}

export type Timer = ReturnType<typeof useTimer>
