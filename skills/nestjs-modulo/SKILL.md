---
name: nestjs-modulo
description: Crear la estructura de un módulo de dominio NestJS en este proyecto, incluyendo entidades y carpetas por responsabilidad; usar al preparar módulos nuevos o ampliar su estructura.
---

# Módulos de dominio NestJS

Revisa `src/autores`, las entidades existentes y las instrucciones del proyecto antes de generar archivos. Conserva las convenciones existentes de NestJS, TypeORM, Zod, ESM e imports `#app/*`.

Para un nuevo dominio crea `src/<dominio>/` con su módulo Nest y las carpetas `controllers`, `dtos`, `entities`, `mappers`, `repositories`, `services` y `validations`. Conserva entidades y código existentes; usa `.gitkeep` para carpetas vacías. Registra el módulo en `AppModule` cuando corresponda.

Identifica las entidades y relaciones a partir del modelo y requisitos disponibles. No inventes campos, restricciones ni operaciones de negocio; señala las decisiones pendientes. No cambies el esquema de base de datos ni generes migraciones sin requisitos suficientes. Si se solicitan operaciones concretas, implementa controladores HTTP, validaciones y DTOs, servicios con reglas, repositorios para acceso a datos y mappers para respuestas, siguiendo el módulo de autores. Registra proveedores y dependencias necesarios y agrega pruebas enfocadas en el comportamiento modificado.


## DTO y fechas calculadas

Cuando el dominio requiera fechas, incorpora el campo a la entidad, al DTO de entrada, a su validación Zod y al DTO de respuesta según corresponda. Para fechas de calendario sin hora, usa `date` en PostgreSQL y cadenas ISO `YYYY-MM-DD`; valida con `z.iso.date()`. Comprueba si el esquema de la base de datos necesita una migración y comunica si queda pendiente.

Los valores derivados solicitados, como los años de publicación, pertenecen al DTO de respuesta y se calculan en el mapper; no los persistas como columnas independientes. Para calcular años completos reutiliza `DateAdapter.fullYearsSince` de `src/common/dates/date.adapter.ts`, basado en date-fns. Usa la fecha UTC actual por defecto; el resultado es negativo para fechas futuras suficientemente lejanas y un 29 de febrero cumple años el 1 de marzo en años no bisiestos. Si el dominio exige otra zona horaria o regla, especifícala y adapta el cálculo. Evita instalar otra librería o duplicar esta lógica. Prueba fechas alrededor del aniversario y casos límite relevantes.

Comprueba la compilación y las pruebas pertinentes. Comunica qué estructura se creó y qué detalles del dominio quedan por definir.
