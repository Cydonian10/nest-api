import { vi } from 'vitest';
import { Test, TestingModule } from '@nestjs/testing';
import { NestFastifyApplication } from '@nestjs/platform-fastify';
import { AppModule } from '#app/app.module.js';
import { DatabaseModule } from '#app/database/database.module.js';
import {
  Controller,
  Module,
  Post,
  StandardSchemaValidationPipe,
} from '@nestjs/common';
import { AutorRepository } from '#app/autores/repositories/autor.repository.js';
import { AutorService } from '#app/autores/services/autor.service.js';
import { LibroRepository } from '#app/libros/repositories/libro.repository.js';
import { err, ok } from '#app/common/result.js';
import { ResultFastifyAdapter } from '#app/common/result-fastify.adapter.js';

@Controller()
class ResultTestController {
  @Post()
  create() {
    return ok({ id: 1 });
  }
}

@Module({})
class MockDatabaseModule {}

describe('API (e2e)', () => {
  let app: NestFastifyApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
      controllers: [ResultTestController],
    })
      .overrideProvider(AutorRepository)
      .useValue({
        listar: vi.fn().mockResolvedValue([[], 0]),
        create: vi.fn((dto) => dto),
        save: vi.fn(async (dto) => ({ id: 1, ...dto })),
      })
      .overrideProvider(LibroRepository)
      .useValue({
        create: vi.fn((dto) => dto),
        save: vi.fn(async (dto) => ({ id: 7, ...dto })),
      })
      .overrideModule(DatabaseModule)
      .useModule(MockDatabaseModule)
      .compile();

    app = moduleFixture.createNestApplication<NestFastifyApplication>(
      new ResultFastifyAdapter(),
    );
    app.useGlobalPipes(new StandardSchemaValidationPipe());
    await app.init();
    await app.getHttpAdapter().getInstance().ready();
  });

  it('crea un libro por CQRS y devuelve sus años de publicación', async () => {
    const fechaPublicacion = '2000-01-01';
    const response = await app.inject({
      method: 'POST',
      url: '/libros',
      payload: { titulo: '  Libro  ', fechaPublicacion },
    });
    expect(response.statusCode).toBe(201);
    expect(response.json().data).toEqual({
      id: 7,
      titulo: 'Libro',
      fechaPublicacion,
      aniosPublicacion: new Date().getUTCFullYear() - 2000,
    });
  });

  it('rechaza una fecha inexistente antes de guardar', async () => {
    const guardar = vi.spyOn(app.get(LibroRepository), 'save');
    const response = await app.inject({
      method: 'POST',
      url: '/libros',
      payload: { titulo: 'Libro', fechaPublicacion: '2025-02-29' },
    });
    expect(response.statusCode).toBe(400);
    expect(guardar).not.toHaveBeenCalled();
  });

  it('/ (GET)', async () => {
    const response = await app.inject({ method: 'GET', url: '/' });
    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({
      message: 'ok',
      status: 200,
      data: [],
    });
  });

  it('lists persisted authors with validated filters', async () => {
    const listar = vi
      .spyOn(app.get(AutorRepository), 'listar')
      .mockResolvedValue([[{ id: 1, name: 'Felipe', age: 20 }], 1]);
    const response = await app.inject({
      method: 'GET',
      url: '/autores?name=Fel&age=20&limit=1',
    });
    expect(listar).toHaveBeenCalledWith({ name: 'Fel', age: 20, limit: 1 });
    expect(response.json()).toEqual({
      message: 'ok',
      status: 200,
      data: [{ id: 1, name: 'Felipe' }],
      pagination: { page: 1, limit: 1, total: 1, totalPages: 1 },
    });
  });

  it('creates an author and returns 201', async () => {
    const save = vi.spyOn(app.get(AutorRepository), 'save');
    const response = await app.inject({
      method: 'POST',
      url: '/autores',
      payload: { name: '  Felipe  ', age: 20 },
    });
    expect(response.statusCode).toBe(201);
    expect(response.json()).toEqual({
      status: 201,
      message: 'ok',
      data: { id: 1, name: 'Felipe' },
    });
    expect(save).toHaveBeenCalledWith({
      name: 'Felipe',
      age: 20,
    });
  });

  it.each([
    {},
    { name: '', age: 20 },
    { name: 'A'.repeat(201), age: 20 },
    { name: 'Felipe', age: -1 },
    { name: 'Felipe', age: 1.5 },
    { name: 'Felipe', age: '20' },
    { name: 'Felipe', age: 2147483648 },
    { name: 'Felipe', age: 20, id: 1 },
  ])('rejects invalid author %o before saving', async (payload) => {
    const save = vi.spyOn(app.get(AutorRepository), 'save');
    const response = await app.inject({
      method: 'POST',
      url: '/autores',
      payload,
    });
    expect(response.statusCode).toBe(400);
    expect(response.json()).toEqual({
      status: 400,
      message: expect.any(String),
    });
    expect(save).not.toHaveBeenCalled();
  });

  it('preserves the POST status', async () => {
    const response = await app.inject({ method: 'POST', url: '/' });
    expect(response.statusCode).toBe(201);
    expect(response.json()).toEqual({
      message: 'ok',
      status: 201,
      data: { id: 1 },
    });
  });

  it('returns the total even when a page is empty', async () => {
    vi.spyOn(app.get(AutorRepository), 'listar').mockResolvedValue([[], 2]);
    const response = await app.inject({
      method: 'GET',
      url: '/autores?page=3&limit=1',
    });
    expect(response.json()).toEqual({
      message: 'ok',
      status: 200,
      data: [],
      pagination: { page: 3, limit: 1, total: 2, totalPages: 2 },
    });
  });

  it.each([
    'limit=0',
    'limit=101',
    'page=1.5',
    'age=-1',
    'age=',
    'name=%20',
    'age=17&age=20',
    'unknown=1',
  ])('rejects %s before calling the service', async (query) => {
    const list = vi.spyOn(app.get(AutorService), 'listar');
    const response = await app.inject({
      method: 'GET',
      url: '/autores?' + query,
    });
    expect(list).not.toHaveBeenCalled();
    expect(response.statusCode).toBe(400);
    expect(response.json()).toEqual({
      status: 400,
      message: expect.any(String),
    });
  });

  it.each([
    ['NOT_FOUND', 404],
    ['CONFLICT', 409],
  ] as const)('maps %s', async (code, status) => {
    vi.spyOn(app.get(AutorService), 'listar').mockResolvedValue(
      err({ code, message: 'Error de prueba' }),
    );
    const response = await app.inject({ method: 'GET', url: '/' });
    expect(response.statusCode).toBe(status);
    expect(response.json()).toEqual({ status, message: 'Error de prueba' });
  });

  it('identifies each invalid field in a single message', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/autores?age=-1&limit=101',
    });
    expect(response.statusCode).toBe(400);
    const { message } = response.json<{ message: string }>();
    expect(message).toContain('age: Debe ser un entero no negativo');
    expect(message).toContain('limit: El máximo es 100');
  });

  it('formats Nest errors', async () => {
    const response = await app.inject({ method: 'GET', url: '/missing' });
    expect(response.statusCode).toBe(404);
    expect(response.json()).toEqual({
      status: 404,
      message: expect.any(String),
    });
  });

  afterEach(async () => {
    await app.close();
  });
});
