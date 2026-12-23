import { Command } from '@nestjs/cqrs';
import type { Result } from '#app/common/result.js';
import type { CrearLibroDto } from '#app/libros/dtos/libro/crear-libro.dto.js';
import type { LibroDto } from '#app/libros/dtos/libro/libro.dto.js';

export class CrearLibroCommand extends Command<Result<LibroDto>> {
  constructor(readonly dto: CrearLibroDto) {
    super();
  }
}
