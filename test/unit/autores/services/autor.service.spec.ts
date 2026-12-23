import { Test } from '@nestjs/testing';
import { describe, expect, it, vi } from 'vitest';
import { AutorRepository } from '#app/autores/repositories/autor.repository.js';
import { AutorService } from '#app/autores/services/autor.service.js';

describe('AutorService.listar', () => {
  const listar = vi.fn<AutorRepository['listar']>();
  const autor = { id: 1, name: 'Felipe', age: 20 };
  let service: AutorService;

  beforeEach(async () => {
    listar.mockReset();
    const module = await Test.createTestingModule({
      providers: [
        AutorService,
        { provide: AutorRepository, useValue: { listar } },
      ],
    }).compile();
    service = module.get(AutorService);
  });

  it('filtra sin agregar paginación cuando no se solicita', async () => {
    listar.mockResolvedValue([[autor], 1]);
    const result = await service.listar({ age: 20 });
    expect(listar).toHaveBeenCalledWith({ age: 20 });
    expect(result).toEqual({ ok: true, value: [{ id: 1, name: 'Felipe' }] });
  });

  it('calcula las páginas con el total filtrado y el límite predeterminado', async () => {
    listar.mockResolvedValue([[autor], 11]);
    expect(await service.listar({ page: 2 })).toEqual({
      ok: true,
      value: [{ id: 1, name: 'Felipe' }],
      pagination: { page: 2, limit: 10, total: 11, totalPages: 2 },
    });
  });
});
