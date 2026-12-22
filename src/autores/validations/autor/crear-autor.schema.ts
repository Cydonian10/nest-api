import { z } from 'zod';

export const crearAutorSchema = z.strictObject({
  name: z
    .string()
    .trim()
    .min(1, 'El nombre es obligatorio')
    .max(200, 'El nombre no puede superar 200 caracteres'),
  age: z
    .number()
    .int('La edad debe ser un entero')
    .min(0, 'La edad no puede ser negativa')
    .max(2147483647, 'La edad supera el máximo permitido'),
});
