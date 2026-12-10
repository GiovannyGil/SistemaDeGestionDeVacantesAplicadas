import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { AreaVacante, TipoVacante } from '../enums/vacante.enums.js';

@Entity('vacantes')
export class Vacante {
  @PrimaryGeneratedColumn({ type: 'integer' })
  id: number;

  @Column({ type: 'varchar', length: 150 })
  nombre: string;

  @Column({ type: 'text' })
  descripcion: string;

  @Column({ type: 'varchar', length: 2048 })
  link: string;

  /** Fecha de aplicación en formato ISO `YYYY-MM-DD` (sin hora ni zona horaria). */
  @Index('idx_vacantes_fecha_aplicacion')
  @Column({ name: 'fecha_aplicacion', type: 'date' })
  fechaAplicacion: string;

  /** `true` = respondieron (1), `false` = aún no respondieron (0). */
  @Column({ type: 'boolean', default: false })
  respondieron: boolean;

  @Column({ name: 'tipo_vacante', type: 'integer' })
  tipoVacante: TipoVacante;

  @Column({ type: 'varchar', length: 150 })
  ubicacion: string;

  @Index('idx_vacantes_area')
  @Column({ type: 'integer' })
  area: AreaVacante;

  @CreateDateColumn({ name: 'creado_en', type: 'datetime' })
  creadoEn: Date;

  @UpdateDateColumn({ name: 'actualizado_en', type: 'datetime' })
  actualizadoEn: Date;
}
