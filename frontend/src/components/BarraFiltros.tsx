import { AREAS_VACANTE, TIPOS_VACANTE } from '../constants/vacantes'
import type {
  AreaVacante,
  FiltroEstado,
  TipoVacante,
} from '../types/vacante'
import { IconoBuscar } from './Icons'

interface BarraFiltrosProps {
  busqueda: string
  onBusqueda: (valor: string) => void
  filtroEstado: FiltroEstado
  onFiltroEstado: (valor: FiltroEstado) => void
  filtroArea: AreaVacante | 'todas'
  onFiltroArea: (valor: AreaVacante | 'todas') => void
  filtroTipo: TipoVacante | 'todos'
  onFiltroTipo: (valor: TipoVacante | 'todos') => void
  total: number
  pendientes: number
  respondidas: number
  hayFiltros: boolean
  onLimpiar: () => void
}

const estados: ReadonlyArray<{ valor: FiltroEstado; etiqueta: string }> = [
  { valor: 'todas', etiqueta: 'Todas' },
  { valor: 'pendientes', etiqueta: 'En espera' },
  { valor: 'respondidas', etiqueta: 'Respondidas' },
]

export function BarraFiltros({
  busqueda,
  onBusqueda,
  filtroEstado,
  onFiltroEstado,
  filtroArea,
  onFiltroArea,
  filtroTipo,
  onFiltroTipo,
  total,
  pendientes,
  respondidas,
  hayFiltros,
  onLimpiar,
}: BarraFiltrosProps) {
  const conteos: Record<FiltroEstado, number> = {
    todas: total,
    pendientes,
    respondidas,
  }

  return (
    <div className="controles">
      <div className="buscador">
        <IconoBuscar className="buscador__icono" />
        <label htmlFor="buscar-vacante" className="sr-only">
          Buscar vacantes
        </label>
        <input
          id="buscar-vacante"
          type="search"
          value={busqueda}
          onChange={(evento) => onBusqueda(evento.target.value)}
          placeholder="Buscar por puesto, empresa o lugar"
          autoComplete="off"
        />
      </div>

      <div className="chips" role="group" aria-label="Filtrar por estado">
        {estados.map((estado) => (
          <button
            key={estado.valor}
            type="button"
            className="chip-filtro"
            aria-pressed={filtroEstado === estado.valor}
            onClick={() => onFiltroEstado(estado.valor)}
          >
            {estado.etiqueta}
            <span className="chip-filtro__cuenta">{conteos[estado.valor]}</span>
          </button>
        ))}
      </div>

      <div className="selectores">
        <label className="selectores__campo">
          <span>Área</span>
          <select
            value={filtroArea}
            onChange={(evento) =>
              onFiltroArea(
                evento.target.value === 'todas'
                  ? 'todas'
                  : (Number(evento.target.value) as AreaVacante),
              )
            }
          >
            <option value="todas">Todas</option>
            {AREAS_VACANTE.map((area) => (
              <option key={area.valor} value={area.valor}>
                {area.etiqueta}
              </option>
            ))}
          </select>
        </label>

        <label className="selectores__campo">
          <span>Tipo</span>
          <select
            value={filtroTipo}
            onChange={(evento) =>
              onFiltroTipo(
                evento.target.value === 'todos'
                  ? 'todos'
                  : (Number(evento.target.value) as TipoVacante),
              )
            }
          >
            <option value="todos">Todos</option>
            {TIPOS_VACANTE.map((tipo) => (
              <option key={tipo.valor} value={tipo.valor}>
                {tipo.etiqueta}
              </option>
            ))}
          </select>
        </label>

        {hayFiltros ? (
          <button
            type="button"
            className="btn btn--texto"
            onClick={onLimpiar}
          >
            Limpiar filtros
          </button>
        ) : null}
      </div>
    </div>
  )
}
