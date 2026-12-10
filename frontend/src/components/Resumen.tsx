interface ResumenProps {
  total: number
  respondidas: number
}

export function Resumen({ total, respondidas }: ResumenProps) {
  const pendientes = total - respondidas
  const porcentaje = total === 0 ? 0 : Math.round((respondidas / total) * 100)

  return (
    <section className="resumen" aria-label="Resumen de postulaciones">
      <div className="resumen__dato">
        <h2 className="resumen__titulo">
          <strong>{respondidas}</strong> de {total} respondieron
        </h2>
        <p className="resumen__nota">
          {pendientes === 0
            ? 'No queda ninguna respuesta pendiente.'
            : `${pendientes} ${pendientes === 1 ? 'sigue' : 'siguen'} en espera · ${porcentaje}% de respuesta`}
        </p>
      </div>
      <div
        className="medidor"
        role="img"
        aria-label={`${porcentaje}% de las postulaciones recibió respuesta`}
      >
        <div className="medidor__pista">
          <span
            className="medidor__relleno"
            style={{ width: `${porcentaje}%` }}
          />
        </div>
        <span className="medidor__cifra">{porcentaje}%</span>
      </div>
    </section>
  )
}
