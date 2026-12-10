import { PartialType } from '@nestjs/mapped-types';
import { CreateVacanteDto } from './create-vacante.dto.js';

/**
 * PATCH: todos los campos son opcionales, pero un campo presente debe ser válido.
 * `skipNullProperties: false` evita que `null` salte las validaciones y llegue a la base de datos.
 */
export class UpdateVacanteDto extends PartialType(CreateVacanteDto, {
  skipNullProperties: false,
}) {}
