import { describe, expect, it } from 'vitest'
import { EXERCISES } from '../data/exercises'
import { buildContext } from './context'
import { completeThrough, INITIAL } from './progress'

describe('buildContext', () => {
  const md = buildContext(completeThrough(INITIAL, 17))

  it('refleja el estado actual', () => {
    expect(md).toContain('Día en curso: 18 de 180 (Bloque B)')
    expect(md).toContain('Días completados: 17')
  })

  it('incluye todos los ejercicios y los 180 días', () => {
    for (const id of Object.keys(EXERCISES)) expect(md).toContain(`(\`${id}\`)`)
    expect(md.match(/^\| \d+ \|/gm)).toHaveLength(180)
  })
})
