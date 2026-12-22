import { describe, expect, it } from 'vitest';
import { validateEnv } from '#app/config/env.js';

describe('environment validation', () => {
  it('applies defaults and converts ports', () => {
    expect(validateEnv({ PORT: '3001', DB_PORT: '5433' })).toMatchObject({
      PORT: 3001,
      DB_PORT: 5433,
      DB_HOST: 'localhost',
    });
  });

  it('preserves other environment variables', () => {
    expect(validateEnv({ OTHER_SETTING: 'value' }).OTHER_SETTING).toBe('value');
  });

  it.each([
    { PORT: '0' },
    { DB_PORT: 'abc' },
    { DB_HOST: '' },
    { DB_PASSWORD: '' },
  ])('rejects invalid environment %o', (env) => {
    expect(() => validateEnv(env)).toThrow('Variables de entorno inválidas');
  });

  it('does not include invalid values in errors', () => {
    expect(() => validateEnv({ DB_PORT: 'secret-value' })).toThrow('DB_PORT');
    try {
      validateEnv({ DB_PORT: 'secret-value' });
    } catch (error) {
      expect(String(error)).not.toContain('secret-value');
    }
  });
});
