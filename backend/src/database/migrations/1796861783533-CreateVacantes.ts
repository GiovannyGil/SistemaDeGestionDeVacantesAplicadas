import type { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateVacantes1796861783533 implements MigrationInterface {
  name = 'CreateVacantes1796861783533';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "vacantes" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "nombre" varchar(150) NOT NULL, "descripcion" text NOT NULL, "link" varchar(2048) NOT NULL, "fecha_aplicacion" date NOT NULL, "respondieron" boolean NOT NULL DEFAULT (0), "tipo_vacante" integer NOT NULL, "ubicacion" varchar(150) NOT NULL, "area" integer NOT NULL, "creado_en" datetime NOT NULL DEFAULT (datetime('now')), "actualizado_en" datetime NOT NULL DEFAULT (datetime('now')))`,
    );
    await queryRunner.query(
      `CREATE INDEX "idx_vacantes_fecha_aplicacion" ON "vacantes" ("fecha_aplicacion") `,
    );
    await queryRunner.query(
      `CREATE INDEX "idx_vacantes_area" ON "vacantes" ("area") `,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "idx_vacantes_area"`);
    await queryRunner.query(`DROP INDEX "idx_vacantes_fecha_aplicacion"`);
    await queryRunner.query(`DROP TABLE "vacantes"`);
  }
}
