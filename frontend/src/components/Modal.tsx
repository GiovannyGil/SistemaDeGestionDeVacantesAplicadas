import { useEffect, useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { IconoCerrar } from './Icons'

interface ModalProps {
  titulo: string
  descripcion?: string
  onCerrar: () => void
  children: ReactNode
  variante?: 'normal' | 'estrecho'
}

export function Modal({
  titulo,
  descripcion,
  onCerrar,
  children,
  variante = 'normal',
}: ModalProps) {
  const tituloId = useId()
  const cajaRef = useRef<HTMLDivElement>(null)
  const onCerrarRef = useRef(onCerrar)

  useEffect(() => {
    onCerrarRef.current = onCerrar
  }, [onCerrar])

  useEffect(() => {
    const focoPrevio =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
    const caja = cajaRef.current

    const alPulsar = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') {
        evento.preventDefault()
        onCerrarRef.current()
        return
      }
      if (evento.key !== 'Tab' || !caja) return

      const enfocables = Array.from(
        caja.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((elemento) => elemento.offsetParent !== null)

      if (enfocables.length === 0) return

      const primero = enfocables[0]
      const ultimo = enfocables[enfocables.length - 1]
      const activo = document.activeElement

      if (evento.shiftKey) {
        if (activo === primero || !caja.contains(activo)) {
          evento.preventDefault()
          ultimo.focus()
        }
      } else if (activo === ultimo) {
        evento.preventDefault()
        primero.focus()
      }
    }

    document.addEventListener('keydown', alPulsar)
    const overflowPrevio = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const primerCampo = caja?.querySelector<HTMLElement>(
      'input, select, textarea',
    )
    const destinoDelFoco = primerCampo ?? caja
    destinoDelFoco?.focus()

    return () => {
      document.removeEventListener('keydown', alPulsar)
      document.body.style.overflow = overflowPrevio
      focoPrevio?.focus()
    }
  }, [])

  return createPortal(
    <div
      className="modal-fondo"
      onMouseDown={(evento) => {
        if (evento.target === evento.currentTarget) onCerrar()
      }}
    >
      <div
        ref={cajaRef}
        className={`modal modal--${variante}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={tituloId}
        tabIndex={-1}
      >
        <header className="modal__cabecera">
          <div>
            <h2 id={tituloId} className="modal__titulo">
              {titulo}
            </h2>
            {descripcion ? (
              <p className="modal__descripcion">{descripcion}</p>
            ) : null}
          </div>
          <button
            type="button"
            className="icono-boton"
            onClick={onCerrar}
            aria-label="Cerrar"
          >
            <IconoCerrar />
          </button>
        </header>
        {children}
      </div>
    </div>,
    document.body,
  )
}
