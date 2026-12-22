import { useEffect, useRef, type ReactNode } from 'react'
import './Sheet.css'

/** Panel inferior modal sobre <dialog>: foco atrapado y Escape gratis. */
export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal()
  }, [])
  return (
    <dialog ref={ref} className="sheet" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="sheet__body">
        <h2>{title}</h2>
        {children}
      </div>
    </dialog>
  )
}
