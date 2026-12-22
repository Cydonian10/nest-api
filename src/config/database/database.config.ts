import { registerAs } from '@nestjs/config';
import { validateEnv } from '#app/config/env.js';

export type DatabaseConfig = {
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
};

export function getDatabaseConfig(): DatabaseConfig {
  const env = validateEnv(process.env);

  return {
    host: env.DB_HOST,
    port: env.DB_PORT,
    username: env.DB_USERNAME,
    password: env.DB_PASSWORD,
    database: env.DB_DATABASE,
  };
}

export default registerAs('database', getDatabaseConfig);
