import { DateAdapter } from '#app/common/dates/date.adapter.js';
import type { LibroDto } from '#app/libros/dtos/libro/libro.dto.js';
import type { Libro } from '#app/libros/entities/libro.entity.js';

export class LibroMapper {
  static toDto({ id, titulo, fechaPublicacion }: Libro): LibroDto {
    return {
      id,
      titulo,
      fechaPublicacion,
      aniosPublicacion: DateAdapter.fullYearsSince(fechaPublicacion),
    };
  }
}
