import { afterEach, describe, expect, it, vi } from 'vitest';
import { getDatabaseConfig } from '#app/config/database/database.config.js';
import { buildDataSourceOptions } from '#app/database/database.options.js';

describe('database configuration', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('uses configured PostgreSQL credentials and disables synchronization', () => {
    vi.stubEnv('DB_HOST', 'db.example');
    vi.stubEnv('DB_PORT', '5433');
    vi.stubEnv('DB_USERNAME', 'test-user');
    vi.stubEnv('DB_PASSWORD', 'test-password');
    vi.stubEnv('DB_DATABASE', 'test-db');
    const options = buildDataSourceOptions(getDatabaseConfig());
    expect(options).toMatchObject({
      type: 'postgres',
      host: 'db.example',
      port: 5433,
      username: 'test-user',
      password: 'test-password',
      database: 'test-db',
      synchronize: false,
      migrationsTableName: 'migrations',
    });
  });

  it.each(['0', '65536', 'abc', '1.5'])('rejects invalid port %s', (port) => {
    vi.stubEnv('DB_PORT', port);
    expect(() => getDatabaseConfig()).toThrow('DB_PORT');
  });
});
