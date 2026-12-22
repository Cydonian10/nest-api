import { z } from 'zod';
import { crearAutorSchema } from '#app/autores/validations/autor/crear-autor.schema.js';

export type CrearAutorDto = z.infer<typeof crearAutorSchema>;
