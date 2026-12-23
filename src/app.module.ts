import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { AutorModule } from '#app/autores/autor.module.js';
import { LibroModule } from '#app/libros/libro.module.js';
import { ConfigModule } from '@nestjs/config';
import databaseConfig from '#app/config/database/database.config.js';
import { DatabaseModule } from '#app/database/database.module.js';
import { validateEnv } from '#app/config/env.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [databaseConfig],
      validate: validateEnv,
    }),
    CqrsModule.forRoot(),
    DatabaseModule,
    AutorModule,
    LibroModule,
  ],
  providers: [],
})
export class AppModule {}
