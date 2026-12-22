import { Test, TestingModule } from '@nestjs/testing';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { AppModule } from './../src/app.module.js';
import { DatabaseModule } from './../src/database/database.module.js';
import { Module } from '@nestjs/common';

@Module({})
class MockDatabaseModule {}

describe('AppController (e2e)', () => {
  let app: NestFastifyApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).overrideModule(DatabaseModule).useModule(MockDatabaseModule).compile();

    app = moduleFixture.createNestApplication<NestFastifyApplication>(new FastifyAdapter());
    await app.init();
    await app.getHttpAdapter().getInstance().ready();
  });

  it('/ (GET)', async () => {
    const response = await app.inject({ method: 'GET', url: '/' });
    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual([
      { name: 'Gabriel', age: 17 },
      { name: 'Felipe', age: 20 },
    ]);
  });

  afterEach(async () => {
    await app.close();
  });
});
