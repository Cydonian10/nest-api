import { describe, expect, it } from 'vitest';
import { crearLibroSchema } from '../../../../src/libros/validations/libro/crear-libro.schema.js';

describe('crearLibroSchema', () => {
  it('acepta un libro y limpia el título', () => {
    expect(
      crearLibroSchema.parse({
        titulo: '  Libro  ',
        fechaPublicacion: '2024-02-29',
      }),
    ).toEqual({ titulo: 'Libro', fechaPublicacion: '2024-02-29' });
  });

  it('rechaza fechas inválidas y campos desconocidos', () => {
    expect(
      crearLibroSchema.safeParse({
        titulo: 'Libro',
        fechaPublicacion: '2023-02-29',
      }).success,
    ).toBe(false);
    expect(
      crearLibroSchema.safeParse({
        titulo: 'Libro',
        fechaPublicacion: '2024-01-01',
        extra: true,
      }).success,
    ).toBe(false);
    expect(crearLibroSchema.safeParse({ titulo: 'Libro' }).success).toBe(false);
  });
});
