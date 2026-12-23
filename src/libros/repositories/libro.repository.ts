import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Libro } from '#app/libros/entities/libro.entity.js';

@Injectable()
export class LibroRepository extends Repository<Libro> {
  constructor(dataSource: DataSource) {
    super(Libro, dataSource.createEntityManager());
  }
}
