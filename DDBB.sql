-- Sistema de Gestión de Vacantes Aplicadas
-- Esquema de referencia de la base de datos (SQLite).
--
-- La fuente de verdad son las migraciones de TypeORM en
-- `backend/src/database/migrations/`. La aplicación las ejecuta al arrancar
-- (`migrationsRun: true`), así que este archivo es solo documentación del
-- esquema resultante: no hace falta ejecutarlo a mano.

CREATE TABLE "vacantes" (
    "id"                integer PRIMARY KEY AUTOINCREMENT NOT NULL,
    "nombre"            varchar(150) NOT NULL,
    "descripcion"       text NOT NULL,
    "link"              varchar(2048) NOT NULL,
    "fecha_aplicacion"  date NOT NULL,
    -- 1 = respondieron, 0 = aún no respondieron
    "respondieron"      boolean NOT NULL DEFAULT (0),
    -- 1 = remoto, 2 = híbrido, 3 = presencial
    "tipo_vacante"      integer NOT NULL,
    "ubicacion"         varchar(150) NOT NULL,
    -- 1 = frontend, 2 = backend, 3 = fullstack, 4 = móvil
    "area"              integer NOT NULL,
    "creado_en"         datetime NOT NULL DEFAULT (datetime('now')),
    "actualizado_en"    datetime NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX "idx_vacantes_fecha_aplicacion" ON "vacantes" ("fecha_aplicacion");
CREATE INDEX "idx_vacantes_area" ON "vacantes" ("area");
