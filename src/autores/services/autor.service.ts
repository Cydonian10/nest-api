import { Injectable } from '@nestjs/common';
import { ok, paginated, type Result } from '#app/common/result.js';
import type { AutorQueryDto } from '#app/autores/schemas/autor-query.schema.js';
import { AutorRepository } from '#app/autores/repositories/autor.repository.js';

@Injectable()
export class AutorService {
  constructor(private readonly autores: AutorRepository) {}

  async listar(
    query: AutorQueryDto,
  ): Promise<Result<{ id: number; name: string; age: number }[]>> {
    const [autores, total] = await this.autores.listar(query);
    const data = autores.map(({ id, name, age }) => ({ id, name, age }));
    if (query.page === undefined && query.limit === undefined) return ok(data);
    return paginated(data, query.page ?? 1, query.limit ?? 10, total);
  }
}
