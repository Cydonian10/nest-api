import { z } from 'zod';
import { paginationSchema } from '#app/common/pagination.schema.js';

export const autorQuerySchema = paginationSchema.extend({
  name: z
    .string('Indica un solo nombre')
    .trim()
    .min(1, 'El nombre no puede estar vacío')
    .optional(),
  age: z
    .string('Indica una sola edad')
    .regex(/^\d+$/, 'Debe ser un entero no negativo')
    .transform(Number)
    .pipe(z.int('Edad inválida'))
    .optional(),
});

export type AutorQueryDto = z.infer<typeof autorQuerySchema>;
