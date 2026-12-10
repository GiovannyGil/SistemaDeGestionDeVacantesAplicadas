export type TipoVacante = 1 | 2 | 3
export type AreaVacante = 1 | 2 | 3 | 4

export interface Vacante {
  id: number
  nombre: string
  descripcion: string
  link: string
  fechaAplicacion: string
  respondieron: boolean
  tipoVacante: TipoVacante
  ubicacion: string
  area: AreaVacante
  creadoEn: string
  actualizadoEn: string
}

/** Campos que acepta la API al crear una vacante. */
export interface VacantePayload {
  nombre: string
  descripcion: string
  link: string
  fechaAplicacion: string
  respondieron: boolean
  tipoVacante: TipoVacante
  ubicacion: string
  area: AreaVacante
}

/** Campos parciales para el PATCH. */
export type VacanteCambios = Partial<VacantePayload>

export type FiltroEstado = 'todas' | 'pendientes' | 'respondidas'

export interface Toast {
  id: number
  mensaje: string
  tono: 'ok' | 'error'
}
