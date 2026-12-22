import 'dotenv/config';
import { DataSource } from 'typeorm';
import { getDatabaseConfig } from '#app/config/database/database.config.js';
import { buildDataSourceOptions } from './database.options.js';

export const AppDataSource = new DataSource(
  buildDataSourceOptions(getDatabaseConfig()),
);
