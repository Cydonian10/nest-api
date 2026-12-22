import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Autor } from '#app/autores/entities/autor/autor.entity.js';
import type { AutorQueryDto } from '#app/autores/schemas/autor-query.schema.js';

@Injectable()
export class AutorRepository extends Repository<Autor> {
  constructor(dataSource: DataSource) {
    super(Autor, dataSource.createEntityManager());
  }

  async listar(query: AutorQueryDto): Promise<[Autor[], number]> {
    const builder = this.createQueryBuilder('autor').orderBy('autor.id', 'ASC');
    if (query.name !== undefined) {
      const name = query.name.replace(/[\\%_]/g, '\\$&');
      builder.andWhere("autor.name ILIKE :name ESCAPE '\\'", {
        name: `%${name}%`,
      });
    }
    if (query.age !== undefined)
      builder.andWhere('autor.age = :age', { age: query.age });
    if (query.page !== undefined || query.limit !== undefined) {
      const { page = 1, limit = 10 } = query;
      builder.skip((page - 1) * limit).take(limit);
    }
    return builder.getManyAndCount();
  }
}
