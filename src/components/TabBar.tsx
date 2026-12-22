import './TabBar.css'

export type Tab = 'step' | 'over' | 'progress'

const TABS: [Tab, string, string][] = [
  ['step', '🏋️', 'Entreno'],
  ['over', '📋', 'Lista'],
  ['progress', '📅', 'Progreso'],
]

export function TabBar({ tab, onChange }: { tab: Tab; onChange: (tab: Tab) => void }) {
  return (
    <nav className="tabbar">
      {TABS.map(([id, icon, label]) => (
        <button key={id} aria-current={tab === id ? 'page' : undefined} onClick={() => onChange(id)}>
          <span aria-hidden>{icon}</span>{label}
        </button>
      ))}
    </nav>
  )
}
