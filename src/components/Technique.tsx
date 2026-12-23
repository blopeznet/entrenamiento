import type { Exercise } from '../data/types'
import './Technique.css'

const diagrams = import.meta.glob<string>('../assets/diagrams/*.svg', { eager: true, query: '?raw', import: 'default' })

export function Technique({ exercise }: { exercise: Exercise }) {
  return (
    <section className="technique">
      <figure>
        {/* SVG propio del repo, incluido en el build */}
        <div dangerouslySetInnerHTML={{ __html: diagrams[`../assets/diagrams/${exercise.id}.svg`] }} />
        <figcaption><span className="dot dot--start">Inicio</span><span className="dot dot--end">Final</span><span className="dot dot--foot">Pie en descarga</span></figcaption>
      </figure>
      <div className="technique__row">
        <p><small>Tempo</small>{exercise.tempo}</p>
        {exercise.videoUrl && <a href={exercise.videoUrl} target="_blank" rel="noopener noreferrer">▶ Vídeo</a>}
      </div>
      <details>
        <summary>Cómo ejecutarlo</summary>
        <ol>{exercise.instructions.map((t) => <li key={t}>{t}</li>)}</ol>
      </details>
      <p className="technique__mistake"><b>Evita:</b> {exercise.mistake}</p>
    </section>
  )
}
