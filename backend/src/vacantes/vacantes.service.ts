import { Injectable, NotFoundException } from '@nestjs/common';
import type { CreateVacanteDto } from './dto/create-vacante.dto.js';
import {
  toVacanteResponse,
  type VacanteResponse,
} from './dto/vacante-response.dto.js';
import type { UpdateVacanteDto } from './dto/update-vacante.dto.js';
import { VacantesRepository } from './vacantes.repository.js';

@Injectable()
export class VacantesService {
  constructor(private readonly vacantes: VacantesRepository) {}

  async create(dto: CreateVacanteDto): Promise<VacanteResponse> {
    const vacante = await this.vacantes.create(dto);
    return toVacanteResponse(vacante);
  }

  async findAll(): Promise<VacanteResponse[]> {
    const vacantes = await this.vacantes.findAll();
    return vacantes.map(toVacanteResponse);
  }

  async findOne(id: number): Promise<VacanteResponse> {
    const vacante = await this.vacantes.findById(id);
    if (!vacante) {
      throw new NotFoundException(`No existe una vacante con id ${id}`);
    }
    return toVacanteResponse(vacante);
  }

  async update(id: number, dto: UpdateVacanteDto): Promise<VacanteResponse> {
    const vacante = await this.vacantes.update(id, dto);
    if (!vacante) {
      throw new NotFoundException(`No existe una vacante con id ${id}`);
    }
    return toVacanteResponse(vacante);
  }

  async remove(id: number): Promise<void> {
    const deleted = await this.vacantes.delete(id);
    if (!deleted) {
      throw new NotFoundException(`No existe una vacante con id ${id}`);
    }
  }
}
