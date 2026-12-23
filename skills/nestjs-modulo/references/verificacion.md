# 5. Verificación y entrega

Elige las comprobaciones según el cambio.

- **Estructura y registro.** Ejecuta `pnpm run build`. Al agregar proveedores, comprueba también el arranque del módulo. La compilación no detecta todas las dependencias ausentes.
- **Reglas y transformaciones.** Guarda pruebas focalizadas en `test/unit/<ruta bajo src>/*.spec.ts`. Usa Vitest y `vi.fn()`. Prueba resultados observables, como el día anterior y el día del aniversario. Ejecuta `pnpm test`.
- **Ruta HTTP.** Revisa `test/e2e/app.e2e-spec.ts`. Esta suite sustituye `DatabaseModule`. Al agregar un repositorio que depende de `DataSource`, sustitúyelo con `overrideProvider` en la configuración de prueba. Conserva el bus CQRS, el handler, el pipe y el adaptador reales. Ejecuta `pnpm run test:e2e`.
- **Persistencia.** Para verificar SQL y restricciones hace falta PostgreSQL. Documenta qué se comprobó contra una base real y qué se simuló.
- **Calidad.** Ejecuta `pnpm run lint` para cambios de código y distingue las advertencias previas de las nuevas.

Para una creación prueba que una entrada válida devuelve 201 y el DTO guardado, y que una inválida devuelve 400 sin persistir. Agrega una petición reproducible en `http/app.http` usando `{{baseUrl}}`. Si pruebas una escritura real usa datos de prueba en un entorno adecuado.

Al entregar, resume la ruta o los archivos creados, las decisiones de dominio asumidas, los resultados y cualquier migración pendiente.
