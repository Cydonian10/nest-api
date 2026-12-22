import { z } from 'zod';

const port = z.coerce.number().int().min(1).max(65535);

export const envSchema = z.looseObject({
  PORT: port.default(3000),
  DB_HOST: z.string().trim().min(1).default('localhost'),
  DB_PORT: port.default(5432),
  DB_USERNAME: z.string().trim().min(1).default('db'),
  DB_PASSWORD: z.string().min(1).default('db123456'),
  DB_DATABASE: z.string().trim().min(1).default('db'),
});

export function validateEnv(env: Record<string, unknown>) {
  const result = envSchema.safeParse(env);
  if (!result.success) {
    const fields = [
      ...new Set(result.error.issues.map((issue) => issue.path.join('.'))),
    ];
    throw new Error(`Variables de entorno inválidas: ${fields.join(', ')}`);
  }
  return result.data;
}
