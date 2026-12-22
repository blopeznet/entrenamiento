import { useEffect, useState } from 'react'
import { parseProgress, STORAGE_KEY, type Progress } from '../domain/progress'

function load(): Progress {
  try {
    return parseProgress(localStorage.getItem(STORAGE_KEY))
  } catch {
    return parseProgress(null)
  }
}

export function useProgress() {
  const [progress, setProgress] = useState(load)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      /* modo privado o cuota: se sigue sin guardar */
    }
  }, [progress])
  return [progress, setProgress] as const
}
