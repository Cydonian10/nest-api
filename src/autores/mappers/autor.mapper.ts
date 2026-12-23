import type { AutorDto } from '#app/autores/dtos/autor/autor.dto.js';
import type { Autor } from '#app/autores/entities/autor.entity.js';

export class AutorMapper {
  static toDto({ id, name }: Autor): AutorDto {
    return { id, name };
  }
}
