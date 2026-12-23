# 3. Validación, DTO y mapper

1. En `validations/<recurso>/<accion>.schema.ts`, define entradas de escritura con `z.strictObject`. Aplica límites de la entidad, normalización y reglas solicitadas. Para filtros paginados reutiliza `src/common/pagination.schema.ts` y revisa `src/autores/validations/autor/autor-query.schema.ts`.
2. En `dtos/<recurso>/<accion>.dto.ts`, infiere el tipo con `z.infer<typeof crearLibroSchema>` o el esquema equivalente. Vincula el esquema al parámetro del controlador. El pipe global de `src/main.ts` valida los parámetros que lo declaran.
3. Declara la respuesta pública en `dtos/<recurso>/<recurso>.dto.ts`. Selecciona los campos explícitamente en `<Recurso>Mapper.toDto`. Evita devolver la entidad completa o aceptar valores calculados en el cuerpo.
4. Si una operación admite relaciones, define cómo se reciben y devuelven. Por ejemplo, la existencia de `AutorLibro` por sí sola no incorpora autores al contrato de creación de libros.

## Fechas y valores calculados

Para una fecha de calendario usa `YYYY-MM-DD` y `z.iso.date()`. Conserva la cadena al pasar de PostgreSQL al DTO. En `src/libros/mappers/libro.mapper.ts` se calcula `aniosPublicacion` al responder, sin almacenarlo.

Reutiliza `DateAdapter.fullYearsSince(fechaPublicacion)` de `src/common/dates/date.adapter.ts`. El adaptador encapsula date-fns y admite un segundo argumento `Date` para pruebas deterministas. Cuenta años completos según la fecha UTC. Para el 29 de febrero, el aniversario en años no bisiestos se cumple el 1 de marzo. Una fecha futura puede dar un valor negativo. Aplica otras reglas solo si el dominio las requiere.
