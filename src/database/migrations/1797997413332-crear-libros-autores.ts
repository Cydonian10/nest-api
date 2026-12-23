import { MigrationInterface, QueryRunner } from 'typeorm';

export class CrearLibrosAutores1797997413332 implements MigrationInterface {
  name = 'CrearLibrosAutores1797997413332';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "libros" ("id" SERIAL NOT NULL, "titulo" character varying(150) NOT NULL, "fecha_publicacion" date NOT NULL, CONSTRAINT "PK_63bdc208aaf1ed7e4df6dba27a6" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "autor-libros" ("id" SERIAL NOT NULL, "orden" integer NOT NULL, "autor_id" integer NOT NULL, "libro_id" integer NOT NULL, CONSTRAINT "UQ_2fa38a119813e2365a01f372eec" UNIQUE ("autor_id", "libro_id"), CONSTRAINT "PK_9f595981a13e5359f08a9abe528" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "autor-libros" ADD CONSTRAINT "FK_79ea993723bf86e45dc7f40f54d" FOREIGN KEY ("autor_id") REFERENCES "autores"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "autor-libros" ADD CONSTRAINT "FK_52eae189ace988a86542e58d4b0" FOREIGN KEY ("libro_id") REFERENCES "libros"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "autor-libros" DROP CONSTRAINT "FK_52eae189ace988a86542e58d4b0"`,
    );
    await queryRunner.query(
      `ALTER TABLE "autor-libros" DROP CONSTRAINT "FK_79ea993723bf86e45dc7f40f54d"`,
    );
    await queryRunner.query(`DROP TABLE "autor-libros"`);
    await queryRunner.query(`DROP TABLE "libros"`);
  }
}
