import { Controller, Get, Query } from '@nestjs/common';
import { type AutorQueryDto } from '#app/autores/dtos/autor/autor-query.dto.js';
import { AutorService } from '#app/autores/services/autor.service.js';
import { autorQuerySchema } from '#app/autores/validations/autor/autor-query.schema.js';

@Controller(['autores', ''])
export class AutorController {
  constructor(private readonly autores: AutorService) {}

  @Get()
  listar(@Query({ schema: autorQuerySchema }) query: AutorQueryDto) {
    return this.autores.listar(query);
  }
}
