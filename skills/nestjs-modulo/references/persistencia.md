# 2. Entidades y migraciones

1. Contrasta los requisitos con las entidades y `src/database/migrations/`. Distingue columnas persistidas, relaciones y campos de salida. No deduzcas restricciones de negocio solo por el nombre del recurso.
2. Define tipos, longitudes y nulabilidad coherentes con la entrada. Para fechas sin hora sigue `Libro.fechaPublicacion`, una cadena con columna PostgreSQL `date` llamada `fecha_publicacion`.
3. Si la relación muchos a muchos guarda datos propios, modela la unión como entidad. En `src/libros/entities/autor-libro.entity.ts`, `AutorLibro` guarda `orden`, dos `ManyToOne` con `JoinColumn` y un par único autor-libro. Los extremos tienen `OneToMany`. Usa `Relation<T>` en las referencias singulares circulares de ESM. Decide la unicidad y el borrado en cascada según el dominio.
4. Verifica `src/database/database.options.ts`. El proyecto descubre archivos `*.entity.ts` o `*.entity.js` y usa `synchronize: false`.

## Cuando se necesite una migración

- Comprueba la base de destino y ejecuta `pnpm run migration:show`. El generador compara entidades con la base conectada. Si hay migraciones pendientes, revisa si ya cubren el cambio antes de generar SQL duplicado.
- Usa un nombre descriptivo que empiece por letra y solo contenga letras y números. Ejemplo de sintaxis: `pnpm run migration:generate AgregarIsbnLibro`. Evita pasar `--` como nombre.
- Revisa `up` y `down`, claves, posibles pérdidas de datos y filas existentes ante columnas obligatorias. Conserva el historial aplicado. Si falta una regla de relleno, indícala antes de alterar datos.
- Si se pidió aplicar los cambios, ejecuta `pnpm run migration:run` y verifica con `pnpm run migration:show`. Si la conexión falla, informa el estado real sin exponer credenciales. La compilación por sí sola no confirma la aplicación del SQL.
