import { Module } from '@nestjs/common';
import { AutorModule } from '#app/autores/autor.module.js';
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
    DatabaseModule,
    AutorModule,
  ],
  providers: [],
})
export class AppModule {}
