import { EXERCISES } from '../data/exercises'
import { isDayDone, type Progress } from './progress'
import { getDay, getPhase, SCHEDULE, TOTAL_DAYS, type PlannedExercise } from './schedule'

const volume = ({ exercise, sets, reps }: PlannedExercise) =>
  exercise.isEms ? exercise.id : `${exercise.id} ${sets}×${reps}`

/** Markdown con el entrenamiento actual, para pegarlo en una IA y pedirle rutinas o ejercicios nuevos. */
export function buildContext(progress: Progress): string {
  const { currentDay, completedSets } = progress
  const completed = SCHEDULE.filter((d) => isDayDone(completedSets, d.day)).length
  const phases = [...new Set(SCHEDULE.map((d) => getPhase(d.day).chip))].map((chip) => {
    const days = SCHEDULE.filter((d) => getPhase(d.day).chip === chip)
    const { title, desc } = getPhase(days[0].day)
    return `- **${chip}.** ${title}. ${desc}`
  })

  const exercises = Object.values(EXERCISES).map((e) => [
    `### ${e.title} (\`${e.id}\`)`,
    `- Músculo: ${e.muscle}`,
    ...(e.load ? [`- Peso: ${e.load}`] : []),
    `- Tempo: ${e.tempo}`,
    `- Descanso: ${e.restSeries}s entre series, ${e.restNextExercise}s antes del siguiente ejercicio`,
    `- Unidad: ${e.prescriptionUnit} (${e.shortTag})`,
    ...e.instructions.map((t, i) => `${i + 1}. ${t}`),
    `- Evitar: ${e.mistake}`,
    ...(e.note ? [`- Nota: ${e.note.title}. ${e.note.text}`] : []),
  ].join('\n'))

  const plan = SCHEDULE.map((d) =>
    `| ${d.day} | ${d.block}${d.deload ? ' (descarga)' : ''} | ~${d.minutes} | ${d.exercises.map(volume).join(', ')} |`)

  return `# Contexto de entrenamiento: rutina sentada ${TOTAL_DAYS} días

## Condiciones
- Tren superior y core, siempre sentado en silla firme sin ruedas. Sin cargar las piernas.
- Si hay una pierna o pie lesionado, va apoyado en alto (otra silla o cojín), sin hacer fuerza.
- Material: dos mancuernas de 2,5 kg, dos mancuernas ajustables de 5 a 10 kg (empezando en 5), un disco de 5 kg, silla y cinturón abdominal EMS.
- EMS: 15–20 min, solo en reposo, nunca sobre piel irritada.

## Estado actual
- Día en curso: ${currentDay} de ${TOTAL_DAYS} (${getDay(currentDay).block})
- Días completados: ${completed}
- Fecha del informe: ${new Date().toLocaleDateString('es-ES')}

## Fases
${phases.join('\n')}

Hay sesiones de descarga periódicas (menos series y repeticiones). Se entrena a diario.

## Plan completo (series×repeticiones)
| Día | Bloque | Min | Ejercicios |
| --- | --- | --- | --- |
${plan.join('\n')}

## Ejercicios actuales
${exercises.join('\n\n')}

## Qué te pido
Propón ejercicios y/o rutinas nuevas compatibles con las condiciones anteriores, sin repetir los actuales. Antes de proponer, pregúntame mi objetivo y si tengo molestias o cambios de material.

Entrega cada ejercicio nuevo en un bloque JSON con este formato, para poder añadirlo a la app:

\`\`\`json
${JSON.stringify(EXERCISES.row, null, 2)}
\`\`\`

- \`id\`: único, en inglés, snake_case.
- \`note\`: \`null\` o \`{ "tone": "sky" | "violet" | "em", "title", "text" }\`.
- \`videoUrl\`: \`null\` si no puedes verificar el enlace.

Para rutinas, indica bloques como listas ordenadas de \`id\`, con series y repeticiones, y a qué días se aplican.
`
}
