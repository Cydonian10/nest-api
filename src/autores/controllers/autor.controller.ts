import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { type AutorQueryDto } from '#app/autores/dtos/autor/autor-query.dto.js';
import { crearAutorSchema } from '#app/autores/validations/autor/crear-autor.schema.js';
import type { CrearAutorDto } from '#app/autores/dtos/autor/crear-autor.dto.js';
import { AutorService } from '#app/autores/services/autor.service.js';
import { autorQuerySchema } from '#app/autores/validations/autor/autor-query.schema.js';

@Controller()
export class AutorController {
  constructor(private readonly autores: AutorService) {}

  @Get(['autores', ''])
  listar(@Query({ schema: autorQuerySchema }) query: AutorQueryDto) {
    return this.autores.listar(query);
  }
  @Post('autores')
  crear(@Body({ schema: crearAutorSchema }) body: CrearAutorDto) {
    return this.autores.crear(body);
  }
}
