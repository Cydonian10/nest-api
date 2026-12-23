import 'reflect-metadata';
import { describe, expect, it } from 'vitest';
import { getMetadataArgsStorage } from 'typeorm';
import { Autor } from '../../../../src/autores/entities/autor.entity.js';
import { AutorLibro } from '../../../../src/libros/entities/autor-libro.entity.js';
import { Libro } from '../../../../src/libros/entities/libro.entity.js';

describe('relación entre autores y libros', () => {
  it('define la entidad intermedia, el orden y la unicidad del par', () => {
    const metadata = getMetadataArgsStorage();
    const relations = metadata.relations.filter(
      (relation) => relation.target === AutorLibro,
    );
    expect(relations.map((relation) => relation.propertyName)).toEqual([
      'autor',
      'libro',
    ]);
    expect(
      relations.every((relation) => relation.relationType === 'many-to-one'),
    ).toBe(true);
    expect(
      metadata.columns.some(
        (column) =>
          column.target === AutorLibro && column.propertyName === 'orden',
      ),
    ).toBe(true);
    expect(
      metadata.uniques.some(
        (unique) =>
          unique.target === AutorLibro &&
          JSON.stringify(unique.columns) === JSON.stringify(['autor', 'libro']),
      ),
    ).toBe(true);
    expect(
      metadata.relations.some(
        (relation) =>
          relation.target === Autor && relation.propertyName === 'autorLibros',
      ),
    ).toBe(true);
    expect(
      metadata.relations.some(
        (relation) =>
          relation.target === Libro && relation.propertyName === 'autorLibros',
      ),
    ).toBe(true);
  });
});
