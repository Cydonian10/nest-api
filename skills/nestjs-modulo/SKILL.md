---
name: nestjs-modulo
description: Crear, organizar o ampliar módulos NestJS en nest-api siguiendo las convenciones de libros y autores. Usar para preparar carpetas por dominio, modelar entidades TypeORM, definir DTO y mappers, o implementar casos de uso CQRS con sus rutas y pruebas.
---

# Módulos NestJS de nest-api

Lee `AGENTS.md`, revisa el dominio actual y ubica qué parte pidió el usuario. Las rutas de código parten de la raíz del repositorio. Lee solo las referencias necesarias. Si se pide un módulo completo, sigue el orden de abajo. Si se pide una etapa, conserva lo ya hecho y limita los cambios a esa etapa y sus dependencias.

1. [Organizar las carpetas](references/estructura.md). Define el dominio, el recurso y la acción. Reutiliza archivos existentes y registra el módulo una sola vez.
2. [Modelar los datos](references/persistencia.md). Identifica entidades y relaciones. Comprueba las migraciones existentes antes de generar otra.
3. [Definir entradas y respuestas](references/contratos.md). Empieza por el esquema Zod, infiere el DTO de entrada y decide qué campos calcular en el mapper.
4. [Implementar la operación](references/casos-de-uso.md). Conecta repositorio, comando o consulta, handler y controlador. Sigue `src/libros` para CQRS y `src/autores` para módulos que ya usan servicios.
5. [Verificar el resultado](references/verificacion.md). Prueba el comportamiento solicitado y entrega un ejemplo cuando exista una ruta HTTP.

Explica en español qué se creó, cómo probarlo y qué quedó pendiente. Distingue lo comprobado con dobles de prueba de lo ejecutado en PostgreSQL.

## Ejemplos de alcance

- «Prepara las carpetas de editoriales» → crea la estructura y registra el módulo. Deja las operaciones para cuando estén definidas.
- «Agrega crear editorial con CQRS» → usa `src/editoriales/use-cases/editoriales/crear-editorial/` y conecta la operación con el contrato solicitado.
- «Agrega la antigüedad al DTO de libro» → revisa el mapper y el adaptador de fechas. Si ya existe la fecha base, basta con calcular la salida y probarla.
