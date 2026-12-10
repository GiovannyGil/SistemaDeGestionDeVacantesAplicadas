import type { Vacante } from '../types/vacante'
import { Modal } from './Modal'

interface ConfirmarEliminacionProps {
  vacante: Vacante
  eliminando: boolean
  error: string | null
  onConfirmar: () => void
  onCerrar: () => void
}

export function ConfirmarEliminacion({
  vacante,
  eliminando,
  error,
  onConfirmar,
  onCerrar,
}: ConfirmarEliminacionProps) {
  return (
    <Modal
      titulo="Eliminar vacante"
      onCerrar={onCerrar}
      variante="estrecho"
    >
      <p className="confirmacion__texto">
        Se eliminará <strong>{vacante.nombre}</strong> de tu registro de
        postulaciones. Esta acción no se puede deshacer.
      </p>

      {error ? (
        <p className="formulario__error" role="alert">
          {error}
        </p>
      ) : null}

      <footer className="formulario__acciones">
        <button type="button" className="btn btn--fantasma" onClick={onCerrar}>
          Cancelar
        </button>
        <button
          type="button"
          className="btn btn--peligro"
          onClick={onConfirmar}
          disabled={eliminando}
        >
          {eliminando ? 'Eliminando…' : 'Eliminar vacante'}
        </button>
      </footer>
    </Modal>
  )
}
