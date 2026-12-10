import type { AreaVacante, TipoVacante } from '../types/vacante'

export const TIPOS_VACANTE: ReadonlyArray<{
  valor: TipoVacante
  etiqueta: string
}> = [
  { valor: 1, etiqueta: 'Remoto' },
  { valor: 2, etiqueta: 'Híbrido' },
  { valor: 3, etiqueta: 'Presencial' },
]

export const AREAS_VACANTE: ReadonlyArray<{
  valor: AreaVacante
  etiqueta: string
}> = [
  { valor: 1, etiqueta: 'Frontend' },
  { valor: 2, etiqueta: 'Backend' },
  { valor: 3, etiqueta: 'Fullstack' },
  { valor: 4, etiqueta: 'Móvil' },
]

export function etiquetaTipo(valor: TipoVacante): string {
  return TIPOS_VACANTE.find((tipo) => tipo.valor === valor)?.etiqueta ?? 'Sin tipo'
}

export function etiquetaArea(valor: AreaVacante): string {
  return AREAS_VACANTE.find((area) => area.valor === valor)?.etiqueta ?? 'Sin área'
}
