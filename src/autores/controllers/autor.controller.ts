import { Controller, Get, Query } from '@nestjs/common';
import {
  autorQuerySchema,
  type AutorQueryDto,
} from '#app/autores/schemas/autor-query.schema.js';
import { AutorService } from '#app/autores/services/autor.service.js';

@Controller(['autores', ''])
export class AutorController {
  constructor(private readonly autores: AutorService) {}

  @Get()
  listar(@Query({ schema: autorQuerySchema }) query: AutorQueryDto) {
    return this.autores.listar(query);
  }
}
