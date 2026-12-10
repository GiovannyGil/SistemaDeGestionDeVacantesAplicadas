import { NotFoundException } from '@nestjs/common';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { CreateVacanteDto } from './dto/create-vacante.dto.js';
import { AreaVacante, TipoVacante } from './enums/vacante.enums.js';
import type { Vacante } from './entities/vacante.entity.js';
import type { VacantesRepository } from './vacantes.repository.js';
import { VacantesService } from './vacantes.service.js';

const vacante: Vacante = {
  id: 1,
  nombre: 'Backend Developer',
  descripcion: 'NestJS + TypeORM',
  link: 'https://example.com/jobs/1',
  fechaAplicacion: '2026-12-01',
  respondieron: false,
  tipoVacante: TipoVacante.Remoto,
  ubicacion: 'Lima, Perú',
  area: AreaVacante.Backend,
  creadoEn: new Date('2026-12-01T10:00:00.000Z'),
  actualizadoEn: new Date('2026-12-01T10:00:00.000Z'),
};

const dto: CreateVacanteDto = {
  nombre: vacante.nombre,
  descripcion: vacante.descripcion,
  link: vacante.link,
  fechaAplicacion: vacante.fechaAplicacion,
  respondieron: vacante.respondieron,
  tipoVacante: vacante.tipoVacante,
  ubicacion: vacante.ubicacion,
  area: vacante.area,
};

describe('VacantesService', () => {
  let repository: {
    create: ReturnType<typeof vi.fn>;
    findAll: ReturnType<typeof vi.fn>;
    findById: ReturnType<typeof vi.fn>;
    update: ReturnType<typeof vi.fn>;
    delete: ReturnType<typeof vi.fn>;
  };
  let service: VacantesService;

  beforeEach(() => {
    repository = {
      create: vi.fn(),
      findAll: vi.fn(),
      findById: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    };
    service = new VacantesService(repository as unknown as VacantesRepository);
  });

  it('crea una vacante y devuelve la forma pública', async () => {
    repository.create.mockResolvedValue(vacante);

    await expect(service.create(dto)).resolves.toEqual({
      id: 1,
      nombre: vacante.nombre,
      descripcion: vacante.descripcion,
      link: vacante.link,
      fechaAplicacion: '2026-12-01',
      respondieron: false,
      tipoVacante: TipoVacante.Remoto,
      ubicacion: vacante.ubicacion,
      area: AreaVacante.Backend,
      creadoEn: '2026-12-01T10:00:00.000Z',
      actualizadoEn: '2026-12-01T10:00:00.000Z',
    });
    expect(repository.create).toHaveBeenCalledWith(dto);
  });

  it('lista las vacantes', async () => {
    repository.findAll.mockResolvedValue([vacante]);

    const result = await service.findAll();

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(1);
  });

  it('lanza 404 cuando la vacante no existe', async () => {
    repository.findById.mockResolvedValue(null);

    await expect(service.findOne(99)).rejects.toBeInstanceOf(NotFoundException);
  });

  it('actualiza solo los campos enviados', async () => {
    repository.update.mockResolvedValue(
      Object.assign({}, vacante, { respondieron: true }),
    );

    const result = await service.update(1, { respondieron: true });

    expect(repository.update).toHaveBeenCalledWith(1, { respondieron: true });
    expect(result.respondieron).toBe(true);
  });

  it('lanza 404 al actualizar o eliminar una vacante inexistente', async () => {
    repository.update.mockResolvedValue(null);
    repository.delete.mockResolvedValue(false);

    await expect(service.update(99, { nombre: 'Otro' })).rejects.toBeInstanceOf(
      NotFoundException,
    );
    await expect(service.remove(99)).rejects.toBeInstanceOf(NotFoundException);
  });

  it('elimina una vacante existente', async () => {
    repository.delete.mockResolvedValue(true);

    await expect(service.remove(1)).resolves.toBeUndefined();
    expect(repository.delete).toHaveBeenCalledWith(1);
  });
});
