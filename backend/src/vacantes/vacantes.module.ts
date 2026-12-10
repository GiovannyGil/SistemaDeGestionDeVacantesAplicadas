import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Vacante } from './entities/vacante.entity.js';
import { VacantesController } from './vacantes.controller.js';
import { VacantesRepository } from './vacantes.repository.js';
import { VacantesService } from './vacantes.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Vacante])],
  controllers: [VacantesController],
  providers: [VacantesService, VacantesRepository],
  exports: [VacantesService],
})
export class VacantesModule {}
