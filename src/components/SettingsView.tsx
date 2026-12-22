import { buildContext } from '../domain/context'
import type { Progress } from '../domain/progress'
import './SettingsView.css'

const FILE_NAME = 'contexto-entrenamiento.md'

async function exportContext(progress: Progress) {
  const file = new File([buildContext(progress)], FILE_NAME, { type: 'text/markdown' })
  // En móvil (sobre todo la PWA instalada en iOS) el menú compartir es más fiable que la descarga
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] })
      return
    } catch (e) {
      if ((e as Error).name === 'AbortError') return
    }
  }
  const url = URL.createObjectURL(file)
  const link = Object.assign(document.createElement('a'), { href: url, download: FILE_NAME })
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function SettingsView({ progress }: { progress: Progress }) {
  return (
    <section className="settings">
      <h2>Ajustes</h2>
      <div className="settings__card">
        <h3>Contexto para IA</h3>
        <p>Archivo Markdown con tu plan, ejercicios y progreso. Súbelo a una IA para pedirle rutinas o ejercicios nuevos.</p>
        <button className="btn btn--primary" onClick={() => exportContext(progress)}>Descargar contexto (.md)</button>
      </div>
    </section>
  )
}
