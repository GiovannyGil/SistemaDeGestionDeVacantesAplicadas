import type { Vacante } from '../types/vacante'

const formateadorFecha = new Intl.DateTimeFormat('es', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

/** `2026-12-01` → `1 dic 2026`, sin desplazamientos por zona horaria. */
export function formatearFecha(iso: string): string {
  if (!iso) return 'Sin fecha'
  const fecha = new Date(`${iso.slice(0, 10)}T00:00:00`)
  if (Number.isNaN(fecha.getTime())) return iso
  return formateadorFecha.format(fecha)
}

export function anfitrionDe(link: string): string {
  try {
    return new URL(link).hostname.replace(/^www\./, '')
  } catch {
    return link
  }
}

/** Mismo orden que entrega la API: aplicación más reciente primero. */
export function ordenarVacantes(lista: Vacante[]): Vacante[] {
  return [...lista].sort(
    (a, b) =>
      b.fechaAplicacion.localeCompare(a.fechaAplicacion) || b.id - a.id,
  )
}

/** Acepta `empresa.com/oferta` y devuelve una URL absoluta. */
export function normalizarLink(valor: string): string {
  const limpio = valor.trim()
  if (!limpio) return limpio
  return /^https?:\/\//i.test(limpio) ? limpio : `https://${limpio}`
}

export function fechaDeHoy(): string {
  const ahora = new Date()
  const local = new Date(ahora.getTime() - ahora.getTimezoneOffset() * 60_000)
  return local.toISOString().slice(0, 10)
}
