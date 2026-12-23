# 1. Estructura por dominio

Antes de escribir, revisa `src/app.module.ts`, el árbol del dominio, las pruebas y los cambios locales. Completa los archivos que el usuario ya empezó. Conserva sus nombres y evita duplicar módulos o proveedores.

Usa el plural para el dominio y el singular para el recurso. Por ejemplo, en libros la acción `crear-libro` agrupa el comando y su handler.

```text
src/libros/
├── libro.module.ts
├── controllers/libro.controller.ts
├── dtos/libro/
│   ├── crear-libro.dto.ts
│   └── libro.dto.ts
├── entities/
│   ├── libro.entity.ts
│   └── autor-libro.entity.ts
├── mappers/libro.mapper.ts
├── repositories/libro.repository.ts
├── services/
├── use-cases/libros/crear-libro/
│   ├── crear-libro.command.ts
│   └── crear-libro.handler.ts
└── validations/libro/crear-libro.schema.ts
```

1. Para estructura completa, crea las carpetas del ejemplo. Usa `.gitkeep` si una carpeta debe conservarse vacía en Git. Crea archivos funcionales solo para las operaciones pedidas.
2. Si hay varios recursos en un dominio, separa sus DTO y validaciones por recurso y sus casos de uso por recurso y acción. Una tabla intermedia no necesita automáticamente rutas propias.
3. Declara el módulo en `src/<dominio>/<recurso>.module.ts` e impórtalo en `AppModule`. Registra cada proveedor en un solo módulo y exporta únicamente los que otro módulo necesite inyectar.
4. Usa nombres de archivo en kebab-case, clases en PascalCase y propiedades en camelCase. Mantén ESM con extensión `.js`, incluso en imports `#app/...`. Importa las clases inyectadas como valores y los tipos de DTO con `import type`.
