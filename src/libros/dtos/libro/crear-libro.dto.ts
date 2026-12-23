import type { z } from 'zod';
import { crearLibroSchema } from '#app/libros/validations/libro/crear-libro.schema.js';

export type CrearLibroDto = z.infer<typeof crearLibroSchema>;
