import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { DeepPartial, QueryDeepPartialEntity } from 'typeorm';
import { Vacante } from './entities/vacante.entity.js';

/**
 * Acceso a datos de vacantes. La lógica de negocio vive en el servicio;
 * aquí solo se construyen las consultas.
 */
@Injectable()
export class VacantesRepository {
  constructor(
    @InjectRepository(Vacante)
    private readonly repository: Repository<Vacante>,
  ) {}

  create(data: DeepPartial<Vacante>): Promise<Vacante> {
    return this.repository.save(this.repository.create(data));
  }

  findAll(): Promise<Vacante[]> {
    return this.repository.find({
      order: { fechaAplicacion: 'DESC', id: 'DESC' },
    });
  }

  findById(id: number): Promise<Vacante | null> {
    return this.repository.findOneBy({ id });
  }

  /**
   * Un solo UPDATE ... WHERE id = ?. Se comprueba `affected` para distinguir
   * "no existe" de "actualizado" sin cargar la fila antes.
   */
  async update(
    id: number,
    changes: QueryDeepPartialEntity<Vacante>,
  ): Promise<Vacante | null> {
    const result = await this.repository.update({ id }, changes);
    if (!result.affected) return null;
    return this.repository.findOneBy({ id });
  }

  async delete(id: number): Promise<boolean> {
    const result = await this.repository.delete({ id });
    return (result.affected ?? 0) > 0;
  }
}
