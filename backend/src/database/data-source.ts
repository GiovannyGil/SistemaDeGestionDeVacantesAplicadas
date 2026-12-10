import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { dataSourceOptions } from './database.config.js';

/**
 * DataSource que usa el CLI de TypeORM (`npm run migration:generate`, etc.).
 * Las migraciones no usan la inyección de dependencias de Nest.
 */
export default new DataSource({ ...dataSourceOptions, migrationsRun: false });
