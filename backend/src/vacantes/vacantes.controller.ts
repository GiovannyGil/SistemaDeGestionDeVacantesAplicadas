import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
// Importaciones de valor (no `import type`): el ValidationPipe necesita el
// metatipo de la clase en tiempo de ejecución para aplicar las validaciones.
import { CreateVacanteDto } from './dto/create-vacante.dto.js';
import { UpdateVacanteDto } from './dto/update-vacante.dto.js';
import { VacantesService } from './vacantes.service.js';

/** Solo HTTP: parámetros, una llamada al servicio y el código de estado. */
@Controller('vacantes')
export class VacantesController {
  constructor(private readonly vacantes: VacantesService) {}

  @Post()
  create(@Body() dto: CreateVacanteDto) {
    return this.vacantes.create(dto);
  }

  @Get()
  findAll() {
    return this.vacantes.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.vacantes.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateVacanteDto) {
    return this.vacantes.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.vacantes.remove(id);
  }
}
