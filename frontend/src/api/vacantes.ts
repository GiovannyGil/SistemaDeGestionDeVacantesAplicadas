import type { Vacante, VacanteCambios, VacantePayload } from '../types/vacante'

export const API_URL = (
  import.meta.env.VITE_API_URL ?? 'http://localhost:3000'
).replace(/\/+$/, '')

export class ApiError extends Error {
  readonly status: number
  readonly detalles: string[]

  constructor(status: number, mensaje: string, detalles: string[] = []) {
    super(mensaje)
    this.name = 'ApiError'
    this.status = status
    this.detalles = detalles
  }
}

export function mensajeDeError(error: unknown): string {
  if (error instanceof ApiError) {
    return error.detalles.length > 0
      ? `${error.message}: ${error.detalles.join('. ')}`
      : error.message
  }
  if (error instanceof Error) return error.message
  return 'Ocurrió un error inesperado.'
}

interface ErrorApi {
  message?: string | string[]
  error?: string
}

async function peticion<T>(ruta: string, init?: RequestInit): Promise<T> {
  let respuesta: Response

  try {
    respuesta = await fetch(`${API_URL}${ruta}`, {
      ...init,
      headers: {
        Accept: 'application/json',
        ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
        ...init?.headers,
      },
      signal: AbortSignal.timeout(10_000),
    })
  } catch {
    throw new ApiError(
      0,
      `No pudimos conectar con la API en ${API_URL}. Verifica que el backend esté corriendo.`,
    )
  }

  if (respuesta.status === 204) return undefined as T

  const cuerpo = (await respuesta.json().catch(() => null)) as
    | (T & ErrorApi)
    | null

  if (!respuesta.ok) {
    const mensaje = Array.isArray(cuerpo?.message)
      ? 'Revisa los datos enviados'
      : (cuerpo?.message ?? 'La API respondió con un error')
    const detalles = Array.isArray(cuerpo?.message) ? cuerpo.message : []
    throw new ApiError(respuesta.status, mensaje, detalles)
  }

  return cuerpo as T
}

export const vacantesApi = {
  listar: () => peticion<Vacante[]>('/vacantes'),
  crear: (datos: VacantePayload) =>
    peticion<Vacante>('/vacantes', {
      method: 'POST',
      body: JSON.stringify(datos),
    }),
  actualizar: (id: number, cambios: VacanteCambios) =>
    peticion<Vacante>(`/vacantes/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(cambios),
    }),
  eliminar: (id: number) =>
    peticion<void>(`/vacantes/${id}`, { method: 'DELETE' }),
}
