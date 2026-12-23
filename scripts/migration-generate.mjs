import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';

const args = process.argv.slice(2);
if (args[0] === '--') args.shift();
const [name] = args;

if (args.length !== 1 || !/^[A-Za-z][A-Za-z0-9]*$/.test(name ?? '')) {
  console.error(
    'Uso: pnpm run migration:generate NombreMigracion (solo letras y números, comenzando con una letra)',
  );
  process.exit(1);
}

const require = createRequire(import.meta.url);
const cli = require.resolve('typeorm/cli.js');
const result = spawnSync(
  process.execPath,
  [
    cli,
    'migration:generate',
    '-d',
    'dist/database/data-source.js',
    `src/database/migrations/${name}`,
  ],
  { stdio: 'inherit' },
);

process.exit(result.status ?? 1);
