import { describe, expect, it } from 'vitest'
import { completeThrough, doneCount, getSets, INITIAL, isDayDone, parseProgress, resetDay, setSets } from './progress'
import { SCHEDULE } from './schedule'

describe('completeThrough', () => {
  it('marca 1..n hechos y pasa al día siguiente', () => {
    const s = completeThrough(INITIAL, 17)
    expect(s.currentDay).toBe(18)
    for (let d = 1; d <= 17; d++) expect(isDayDone(s.completedSets, d)).toBe(true)
    expect(doneCount(s.completedSets, 18)).toBe(0)
  })

  it('al corregir a menos días, desmarca los posteriores', () => {
    const s = completeThrough(completeThrough(INITIAL, 30), 5)
    expect(isDayDone(s.completedSets, 5)).toBe(true)
    expect(isDayDone(s.completedSets, 7)).toBe(false)
  })

  it('conserva el progreso parcial del día en curso', () => {
    const partial = setSets(INITIAL, 4, 0, [true, false, false])
    expect(getSets(completeThrough(partial, 3).completedSets, 4, 0)).toEqual([true, false, false])
  })

  it('admite 0 y el total', () => {
    expect(completeThrough(completeThrough(INITIAL, 9), 0).completedSets).toEqual({})
    const all = completeThrough(INITIAL, 180)
    expect(all.currentDay).toBe(180)
    expect(SCHEDULE.every((d) => isDayDone(all.completedSets, d.day))).toBe(true)
  })
})

describe('persistencia', () => {
  it('lee datos guardados', () => {
    const s = parseProgress(JSON.stringify({ currentDay: 2, currentExIndex: 1, viewMode: 'overview', completedSets: { '1': { press: [true, true] } } }))
    expect(s).toMatchObject({ currentDay: 2, currentExIndex: 1, viewMode: 'over' })
    expect(getSets(s.completedSets, 1, 0)).toEqual([true, true])
  })

  it('tolera basura', () => {
    expect(parseProgress('{')).toEqual(INITIAL)
    expect(parseProgress(null)).toEqual(INITIAL)
  })

  it('reinicia solo el día pedido', () => {
    const s = resetDay(completeThrough(INITIAL, 3), 2)
    expect(isDayDone(s.completedSets, 1)).toBe(true)
    expect(isDayDone(s.completedSets, 2)).toBe(false)
  })
})
