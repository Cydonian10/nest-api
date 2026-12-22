import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1797972302353 implements MigrationInterface {
    name = 'Init1797972302353'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "autores" ("id" SERIAL NOT NULL, "name" character varying(200) NOT NULL, "age" integer NOT NULL, CONSTRAINT "PK_8973029e8bb26f72a4738afc834" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "autores"`);
    }

}
