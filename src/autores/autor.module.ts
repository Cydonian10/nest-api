import { Module } from '@nestjs/common';
import { AutorController } from '#app/autores/controllers/autor.controller.js';
import { AutorService } from '#app/autores/services/autor.service.js';
import { AutorRepository } from '#app/autores/repositories/autor.repository.js';

@Module({
  controllers: [AutorController],
  providers: [AutorService, AutorRepository],
  exports: [AutorService],
})
export class AutorModule {}
