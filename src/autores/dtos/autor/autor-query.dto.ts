import { autorQuerySchema } from '#app/autores/validations/autor/autor-query.schema.js';
import z from 'zod';

export type AutorQueryDto = z.infer<typeof autorQuerySchema>;
