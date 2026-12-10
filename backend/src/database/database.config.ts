import { mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import type { DataSourceOptions } from 'typeorm';
import { Vacante } from '../vacantes/entities/vacante.entity.js';

/** `src/database` y `dist/database` quedan ambos a dos niveles de la raíz del backend. */
const projectRoot = resolve(import.meta.dirname, '..', '..');

/** Ruta absoluta del archivo SQLite. `DATABASE_FILE` puede ser relativo a `backend/` o `:memory:`. */
export function resolveDatabaseFile(): string {
  const configured = process.env.DATABASE_FILE;
  if (configured === ':memory:') return configured;
  return configured
    ? resolve(projectRoot, configured)
    : join(projectRoot, 'data', 'vacantes.db');
}

const database = resolveDatabaseFile();
if (database !== ':memory:') {
  mkdirSync(dirname(database), { recursive: true });
}

/**
 * Opciones compartidas por la aplicación (Nest) y por el CLI de TypeORM.
 * `synchronize` queda desactivado a propósito: el esquema cambia solo con migraciones.
 */
export const dataSourceOptions: DataSourceOptions = {
  type: 'better-sqlite3',
  database,
  entities: [Vacante],
  // En desarrollo/tests se ejecuta TypeScript; en `dist` los archivos ya son JS.
  migrations: [
    join(import.meta.dirname, 'migrations', '*.js'),
    join(import.meta.dirname, 'migrations', '*.ts'),
  ],
  migrationsTableName: 'migraciones',
  migrationsRun: true,
  synchronize: false,
  logging: process.env.TYPEORM_LOGGING === 'true',
};
