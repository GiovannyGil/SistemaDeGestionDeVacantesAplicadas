import { useState, type FormEvent } from 'react'
import { mensajeDeError } from '../api/vacantes'
import { AREAS_VACANTE, TIPOS_VACANTE } from '../constants/vacantes'
import { fechaDeHoy, normalizarLink } from '../lib/format'
import type {
  AreaVacante,
  TipoVacante,
  Vacante,
  VacantePayload,
} from '../types/vacante'
import { Modal } from './Modal'

interface FormularioVacanteProps {
  vacante?: Vacante
  onGuardar: (datos: VacantePayload, id?: number) => Promise<void>
  onCerrar: () => void
}

export function FormularioVacante({
  vacante,
  onGuardar,
  onCerrar,
}: FormularioVacanteProps) {
  const editando = vacante !== undefined
  const [nombre, setNombre] = useState(vacante?.nombre ?? '')
  const [link, setLink] = useState(vacante?.link ?? '')
  const [ubicacion, setUbicacion] = useState(vacante?.ubicacion ?? '')
  const [descripcion, setDescripcion] = useState(vacante?.descripcion ?? '')
  const [fechaAplicacion, setFechaAplicacion] = useState(
    vacante?.fechaAplicacion ?? fechaDeHoy(),
  )
  const [tipoVacante, setTipoVacante] = useState<TipoVacante>(
    vacante?.tipoVacante ?? 1,
  )
  const [area, setArea] = useState<AreaVacante>(vacante?.area ?? 1)
  const [respondieron, setRespondieron] = useState(
    vacante?.respondieron ?? false,
  )
  const [error, setError] = useState<string | null>(null)
  const [guardando, setGuardando] = useState(false)

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    setError(null)

    const faltantes: string[] = []
    if (!nombre.trim()) faltantes.push('el nombre del puesto')
    if (!link.trim()) faltantes.push('el link de la oferta')
    if (!ubicacion.trim()) faltantes.push('la ubicación')
    if (!descripcion.trim()) faltantes.push('la descripción')
    if (!fechaAplicacion) faltantes.push('la fecha de aplicación')

    if (faltantes.length > 0) {
      setError(`Falta completar ${faltantes.join(', ')}.`)
      return
    }

    const datos: VacantePayload = {
      nombre: nombre.trim(),
      descripcion: descripcion.trim(),
      link: normalizarLink(link),
      fechaAplicacion,
      respondieron,
      tipoVacante,
      ubicacion: ubicacion.trim(),
      area,
    }

    setGuardando(true)
    try {
      await onGuardar(datos, vacante?.id)
    } catch (fallo) {
      setError(mensajeDeError(fallo))
      setGuardando(false)
    }
  }

  return (
    <Modal
      titulo={editando ? 'Editar vacante' : 'Nueva vacante'}
      descripcion={
        editando
          ? 'Actualiza los datos de esta postulación.'
          : 'Registra la oferta que enviaste para hacerle seguimiento.'
      }
      onCerrar={onCerrar}
    >
      <form className="formulario" onSubmit={manejarEnvio} noValidate>
        <div className="formulario__campos">
          <label className="campo campo--ancho">
            <span className="campo__etiqueta">Nombre de la vacante</span>
            <input
              value={nombre}
              onChange={(evento) => setNombre(evento.target.value)}
              placeholder="Desarrollador Backend"
              maxLength={150}
              autoComplete="off"
              required
            />
          </label>

          <label className="campo">
            <span className="campo__etiqueta">Link de la oferta</span>
            <input
              value={link}
              onChange={(evento) => setLink(evento.target.value)}
              placeholder="empresa.com/oferta"
              inputMode="url"
              autoComplete="url"
              maxLength={2048}
              required
            />
            <span className="campo__ayuda">
              Si no incluyes el protocolo, agregamos https://
            </span>
          </label>

          <label className="campo">
            <span className="campo__etiqueta">Fecha de aplicación</span>
            <input
              type="date"
              value={fechaAplicacion}
              onChange={(evento) => setFechaAplicacion(evento.target.value)}
              required
            />
          </label>

          <label className="campo">
            <span className="campo__etiqueta">Ubicación</span>
            <input
              value={ubicacion}
              onChange={(evento) => setUbicacion(evento.target.value)}
              placeholder="Lima, Perú"
              maxLength={150}
              autoComplete="address-level2"
              required
            />
          </label>

          <label className="campo">
            <span className="campo__etiqueta">Tipo de vacante</span>
            <select
              value={tipoVacante}
              onChange={(evento) =>
                setTipoVacante(Number(evento.target.value) as TipoVacante)
              }
            >
              {TIPOS_VACANTE.map((tipo) => (
                <option key={tipo.valor} value={tipo.valor}>
                  {tipo.etiqueta}
                </option>
              ))}
            </select>
          </label>

          <label className="campo">
            <span className="campo__etiqueta">Área</span>
            <select
              value={area}
              onChange={(evento) =>
                setArea(Number(evento.target.value) as AreaVacante)
              }
            >
              {AREAS_VACANTE.map((opcion) => (
                <option key={opcion.valor} value={opcion.valor}>
                  {opcion.etiqueta}
                </option>
              ))}
            </select>
          </label>

          <label className="campo">
            <span className="campo__etiqueta">Respondieron</span>
            <span className="interruptor">
              <input
                type="checkbox"
                checked={respondieron}
                onChange={(evento) => setRespondieron(evento.target.checked)}
              />
              <span>
                {respondieron
                  ? 'Ya respondieron a esta postulación'
                  : 'Aún esperas respuesta'}
              </span>
            </span>
          </label>

          <label className="campo campo--ancho">
            <span className="campo__etiqueta">Descripción</span>
            <textarea
              value={descripcion}
              onChange={(evento) => setDescripcion(evento.target.value)}
              placeholder="Requisitos, responsabilidades, notas de la entrevista…"
              rows={3}
              maxLength={2000}
              required
            />
          </label>
        </div>

        {error ? (
          <p className="formulario__error" role="alert">
            {error}
          </p>
        ) : null}

        <footer className="formulario__acciones">
          <button
            type="button"
            className="btn btn--fantasma"
            onClick={onCerrar}
          >
            Cancelar
          </button>
          <button type="submit" className="btn btn--primario" disabled={guardando}>
            {guardando
              ? 'Guardando…'
              : editando
                ? 'Guardar cambios'
                : 'Registrar vacante'}
          </button>
        </footer>
      </form>
    </Modal>
  )
}
