import { Transform, type TransformFnParams } from 'class-transformer';
import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsString,
  IsUrl,
  MaxLength,
} from 'class-validator';
import { AreaVacante, TipoVacante } from '../enums/vacante.enums.js';

const trim = ({ value }: TransformFnParams): unknown =>
  typeof value === 'string' ? value.trim() : value;

/**
 * Acepta `true`/`false` y también `1`/`0` (o sus versiones en texto),
 * porque el requisito original describe el campo como un bit.
 * Cualquier otro valor se deja pasar para que `@IsBoolean()` lo rechace.
 */
const toBoolean = ({ value }: TransformFnParams): unknown => {
  if (value === true || value === 1 || value === '1' || value === 'true')
    return true;
  if (value === false || value === 0 || value === '0' || value === 'false')
    return false;
  return value;
};

export class CreateVacanteDto {
  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  nombre: string;

  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  descripcion: string;

  @Transform(trim)
  @IsUrl(
    {
      protocols: ['http', 'https'],
      require_protocol: false,
      require_tld: false,
    },
    { message: 'link debe ser una URL válida' },
  )
  @MaxLength(2048)
  link: string;

  /** Fecha ISO: `YYYY-MM-DD` (también acepta fecha y hora ISO completas). */
  @IsDateString(
    { strict: true },
    { message: 'fechaAplicacion debe ser una fecha ISO válida' },
  )
  fechaAplicacion: string;

  @Transform(toBoolean)
  @IsBoolean()
  respondieron: boolean;

  @IsEnum(TipoVacante, {
    message: `tipoVacante debe ser uno de: ${Object.values(TipoVacante)
      .filter((value) => typeof value === 'number')
      .join(', ')}`,
  })
  tipoVacante: TipoVacante;

  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  ubicacion: string;

  @IsEnum(AreaVacante, {
    message: `area debe ser uno de: ${Object.values(AreaVacante)
      .filter((value) => typeof value === 'number')
      .join(', ')}`,
  })
  area: AreaVacante;
}
