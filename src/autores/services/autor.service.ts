import type { AutorDto } from '#app/autores/dtos/autor/autor.dto.js';
import { AutorMapper } from '#app/autores/mappers/autor.mapper.js';
import type { CrearAutorDto } from '#app/autores/dtos/autor/crear-autor.dto.js';
import { Injectable } from '@nestjs/common';
import { ok, paginated, type Result } from '#app/common/result.js';
import type { AutorQueryDto } from '#app/autores/dtos/autor/autor-query.dto.js';
import { AutorRepository } from '#app/autores/repositories/autor.repository.js';

@Injectable()
export class AutorService {
  constructor(private readonly autores: AutorRepository) {}

  async listar(query: AutorQueryDto): Promise<Result<AutorDto[]>> {
    const [autores, total] = await this.autores.listar(query);
    const data = autores.map(AutorMapper.toDto);
    if (query.page === undefined && query.limit === undefined) return ok(data);
    return paginated(data, query.page ?? 1, query.limit ?? 10, total);
  }

  async crear(dto: CrearAutorDto): Promise<Result<AutorDto>> {
    const newAutor = this.autores.create(dto);
    const autor = await this.autores.save(newAutor);
    return ok(AutorMapper.toDto(autor));
  }
}
