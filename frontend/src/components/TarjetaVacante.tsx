import { etiquetaArea, etiquetaTipo } from '../constants/vacantes'
import { anfitrionDe, formatearFecha } from '../lib/format'
import type { Vacante } from '../types/vacante'
import {
  IconoBasura,
  IconoCalendario,
  IconoFlecha,
  IconoLapiz,
  IconoUbicacion,
} from './Icons'

interface TarjetaVacanteProps {
  vacante: Vacante
  ocupada: boolean
  onEditar: (vacante: Vacante) => void
  onEliminar: (vacante: Vacante) => void
  onAlternarRespondieron: (vacante: Vacante) => void
}

export function TarjetaVacante({
  vacante,
  ocupada,
  onEditar,
  onEliminar,
  onAlternarRespondieron,
}: TarjetaVacanteProps) {
  return (
    <article
      className={`tarjeta ${
        vacante.respondieron ? 'tarjeta--respondida' : 'tarjeta--pendiente'
      }`}
    >
      <div className="tarjeta__cabecera">
        <div className="tarjeta__etiquetas">
          <span className="etiqueta etiqueta--area">
            {etiquetaArea(vacante.area)}
          </span>
          <span className="etiqueta">{etiquetaTipo(vacante.tipoVacante)}</span>
        </div>
        <span
          className={`estado ${
            vacante.respondieron ? 'estado--ok' : 'estado--espera'
          }`}
        >
          <span className="estado__punto" aria-hidden="true" />
          {vacante.respondieron ? 'Respondió' : 'En espera'}
        </span>
      </div>

      <h3 className="tarjeta__titulo">{vacante.nombre}</h3>
      <p className="tarjeta__descripcion">{vacante.descripcion}</p>

      <dl className="tarjeta__datos">
        <div>
          <dt>
            <IconoUbicacion size={15} />
            Ubicación
          </dt>
          <dd>{vacante.ubicacion}</dd>
        </div>
        <div>
          <dt>
            <IconoCalendario size={15} />
            Aplicación
          </dt>
          <dd>
            <time dateTime={vacante.fechaAplicacion}>
              {formatearFecha(vacante.fechaAplicacion)}
            </time>
          </dd>
        </div>
      </dl>

      <a
        className="tarjeta__enlace"
        href={vacante.link}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>Ver oferta</span>
        <span className="tarjeta__host">{anfitrionDe(vacante.link)}</span>
        <IconoFlecha size={14} />
      </a>

      <footer className="tarjeta__acciones">
        <button
          type="button"
          className="btn btn--suave"
          onClick={() => onAlternarRespondieron(vacante)}
          disabled={ocupada}
        >
          {vacante.respondieron ? 'Marcar en espera' : 'Marcar respondida'}
        </button>
        <button
          type="button"
          className="icono-boton"
          onClick={() => onEditar(vacante)}
          aria-label={`Editar ${vacante.nombre}`}
        >
          <IconoLapiz />
        </button>
        <button
          type="button"
          className="icono-boton icono-boton--peligro"
          onClick={() => onEliminar(vacante)}
          aria-label={`Eliminar ${vacante.nombre}`}
        >
          <IconoBasura />
        </button>
      </footer>
    </article>
  )
}
