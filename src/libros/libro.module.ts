import { Module } from '@nestjs/common';

import { LibroController } from './controllers/libro.controller.js';
import { LibroRepository } from './repositories/libro.repository.js';
import { CrearLibroHandler } from './use-cases/libros/crear-libro/crear-libro.handler.js';

@Module({
  controllers: [LibroController],
  providers: [LibroRepository, CrearLibroHandler],
})
export class LibroModule {}
