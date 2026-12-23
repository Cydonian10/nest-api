import { Body, Controller, Post } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import type { CrearLibroDto } from '#app/libros/dtos/libro/crear-libro.dto.js';
import { CrearLibroCommand } from '#app/libros/use-cases/libros/crear-libro/crear-libro.command.js';
import { crearLibroSchema } from '#app/libros/validations/libro/crear-libro.schema.js';

@Controller('libros')
export class LibroController {
  constructor(private readonly commandBus: CommandBus) {}

  @Post()
  crear(@Body({ schema: crearLibroSchema }) dto: CrearLibroDto) {
    return this.commandBus.execute(new CrearLibroCommand(dto));
  }
}
