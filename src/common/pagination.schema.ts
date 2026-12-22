import { z } from 'zod';

const positiveInteger = z
  .string('Debe ser un único entero positivo')
  .regex(/^\d+$/, 'Debe ser un entero positivo')
  .transform(Number)
  .pipe(z.int('Debe ser un entero válido').positive('Debe ser mayor que 0'));

export const paginationSchema = z.strictObject(
  {
    page: positiveInteger.optional(),
    limit: positiveInteger
      .pipe(z.number().max(100, 'El máximo es 100'))
      .optional(),
  },
  { error: 'Parámetro de consulta desconocido' },
);
