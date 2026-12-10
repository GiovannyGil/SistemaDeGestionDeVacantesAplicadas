import type { Toast } from '../types/vacante'
import { IconoCerrar } from './Icons'

interface ToastsProps {
  toasts: Toast[]
  onDescartar: (id: number) => void
}

export function Toasts({ toasts, onDescartar }: ToastsProps) {
  if (toasts.length === 0) return null

  return (
    <div className="toasts" aria-live="polite" aria-atomic="false">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast--${toast.tono}`}>
          <p>{toast.mensaje}</p>
          <button
            type="button"
            className="toast__cerrar"
            onClick={() => onDescartar(toast.id)}
            aria-label="Descartar notificación"
          >
            <IconoCerrar size={14} />
          </button>
        </div>
      ))}
    </div>
  )
}
