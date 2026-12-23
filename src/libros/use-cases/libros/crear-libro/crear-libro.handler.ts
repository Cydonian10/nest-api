import { CommandHandler, type ICommandHandler } from '@nestjs/cqrs';
import { ok } from '#app/common/result.js';
import { LibroMapper } from '#app/libros/mappers/libro.mapper.js';
import { LibroRepository } from '#app/libros/repositories/libro.repository.js';
import { CrearLibroCommand } from './crear-libro.command.js';

@CommandHandler(CrearLibroCommand)
export class CrearLibroHandler implements ICommandHandler<CrearLibroCommand> {
  constructor(private readonly libros: LibroRepository) {}

  async execute({ dto }: CrearLibroCommand) {
    const libro = this.libros.create(dto);
    const guardado = await this.libros.save(libro);
    return ok(LibroMapper.toDto(guardado));
  }
}
