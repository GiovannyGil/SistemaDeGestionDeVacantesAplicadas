import type { AreaVacante, TipoVacante } from '../enums/vacante.enums.js';
import type { Vacante } from '../entities/vacante.entity.js';

/** Forma pública de una vacante: nunca se devuelve la entidad del ORM. */
export interface VacanteResponse {
  id: number;
  nombre: string;
  descripcion: string;
  link: string;
  fechaAplicacion: string;
  respondieron: boolean;
  tipoVacante: TipoVacante;
  ubicacion: string;
  area: AreaVacante;
  creadoEn: string;
  actualizadoEn: string;
}

export function toVacanteResponse(vacante: Vacante): VacanteResponse {
  return {
    id: vacante.id,
    nombre: vacante.nombre,
    descripcion: vacante.descripcion,
    link: vacante.link,
    fechaAplicacion: vacante.fechaAplicacion,
    respondieron: vacante.respondieron,
    tipoVacante: vacante.tipoVacante,
    ubicacion: vacante.ubicacion,
    area: vacante.area,
    creadoEn: vacante.creadoEn.toISOString(),
    actualizadoEn: vacante.actualizadoEn.toISOString(),
  };
}
