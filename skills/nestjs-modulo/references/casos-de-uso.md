# 4. Repositorio y caso de uso

Sigue el ejemplo completo de `src/libros/use-cases/libros/crear-libro/`. Mantén un solo responsable de coordinar la operación. Si el dominio usa un servicio como `AutorService`, conserva ese flujo salvo que se solicite CQRS.

## Escritura con CQRS

1. Crea un repositorio `@Injectable()` que extienda `Repository<Entidad>`. Inyecta `DataSource` y llama a `super(Entidad, dataSource.createEntityManager())`. Reutiliza los métodos heredados. Coloca consultas específicas en el repositorio.
2. En `use-cases/<recursos>/<accion>/<accion>.command.ts`, extiende `Command<Result<RecursoDto>>` de `@nestjs/cqrs` y recibe el DTO en el constructor con `readonly`. Llama a `super()`.
3. En `<accion>.handler.ts`, usa `@CommandHandler(MiComando)` e implementa `ICommandHandler<MiComando>`. Inyecta el repositorio. En creación, el método de libros sigue este flujo:

```ts
async execute({ dto }: CrearLibroCommand) {
  const libro = this.libros.create(dto);
  const guardado = await this.libros.save(libro);
  return ok(LibroMapper.toDto(guardado));
}
```

4. En el controlador valida con `@Body({ schema: crearLibroSchema })` y devuelve `this.commandBus.execute(new CrearLibroCommand(dto))`. Mantén las reglas en el handler. Agrega servicios solo si encapsulan lógica que lo justifique.
5. Registra el controlador en `controllers` y el repositorio y handler en `providers` del módulo. Comprueba que `CqrsModule.forRoot()` esté una sola vez en `AppModule`.
6. Si el caso incluye varias escrituras que deben completarse juntas, usa una transacción y los repositorios del manager transaccional para todas ellas. Por ejemplo, guardar un libro con sus vínculos y su orden, si así se pide.

## Lectura con CQRS

Usa `<accion>.query.ts`, `Query<Result<...>>`, `@QueryHandler`, `IQueryHandler` y `QueryBus.execute`. Para evitar confundir los dos símbolos `Query`, importa el decorador HTTP en el controlador y la clase CQRS en el archivo de consulta. Para listados, sigue los filtros y el orden estable de `src/autores/repositories/autor.repository.ts`.

## Respuestas

Usa `ok`, `paginated` o `err` de `src/common/result.ts`. Para listados sin paginación devuelve `ok(items)`. Con paginación usa `paginated(items, page, limit, total)`. Para errores previstos elige un código existente. El adaptador `src/common/result-fastify.adapter.ts` construye la respuesta HTTP. Evita envolverla dos veces.
