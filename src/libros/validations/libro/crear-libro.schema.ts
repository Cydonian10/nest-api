import { z } from 'zod';

export const crearLibroSchema = z.strictObject({
  titulo: z
    .string()
    .trim()
    .min(1, 'El título es obligatorio')
    .max(150, 'El título no puede superar 150 caracteres'),
  fechaPublicacion: z.iso.date(
    'La fecha de publicación debe tener el formato YYYY-MM-DD',
  ),
});
