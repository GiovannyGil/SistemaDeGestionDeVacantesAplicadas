/**
 * Valores numéricos persistidos en la columna `tipo_vacante`.
 * Se guardan como enteros para no atar el esquema a la representación de texto.
 */
export enum TipoVacante {
  Remoto = 1,
  Hibrido = 2,
  Presencial = 3,
}

/** Valores numéricos persistidos en la columna `area`. */
export enum AreaVacante {
  Frontend = 1,
  Backend = 2,
  Fullstack = 3,
  Movil = 4,
}
