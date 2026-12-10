import { useCallback, useEffect, useState } from 'react'
import { mensajeDeError, vacantesApi } from '../api/vacantes'
import { ordenarVacantes } from '../lib/format'
import type { Vacante, VacanteCambios, VacantePayload } from '../types/vacante'

export function useVacantes() {
  const [vacantes, setVacantes] = useState<Vacante[]>([])
  const [cargando, setCargando] = useState(true)
  const [errorCarga, setErrorCarga] = useState<string | null>(null)

  const consultar = useCallback(async () => {
    try {
      setVacantes(ordenarVacantes(await vacantesApi.listar()))
      setErrorCarga(null)
    } catch (error) {
      setErrorCarga(mensajeDeError(error))
    } finally {
      setCargando(false)
    }
  }, [])

  const recargar = useCallback(async () => {
    setCargando(true)
    setErrorCarga(null)
    await consultar()
  }, [consultar])

  useEffect(() => {
    let activo = true

    vacantesApi
      .listar()
      .then((lista) => {
        if (!activo) return
        setVacantes(ordenarVacantes(lista))
        setErrorCarga(null)
      })
      .catch((error: unknown) => {
        if (activo) setErrorCarga(mensajeDeError(error))
      })
      .finally(() => {
        if (activo) setCargando(false)
      })

    return () => {
      activo = false
    }
  }, [])

  const crear = useCallback(async (datos: VacantePayload) => {
    const creada = await vacantesApi.crear(datos)
    setVacantes((previas) => ordenarVacantes([...previas, creada]))
    return creada
  }, [])

  const actualizar = useCallback(
    async (id: number, cambios: VacanteCambios) => {
      const actualizada = await vacantesApi.actualizar(id, cambios)
      setVacantes((previas) =>
        ordenarVacantes(
          previas.map((vacante) =>
            vacante.id === id ? actualizada : vacante,
          ),
        ),
      )
      return actualizada
    },
    [],
  )

  const eliminar = useCallback(async (id: number) => {
    await vacantesApi.eliminar(id)
    setVacantes((previas) => previas.filter((vacante) => vacante.id !== id))
  }, [])

  return {
    vacantes,
    cargando,
    errorCarga,
    recargar,
    crear,
    actualizar,
    eliminar,
  }
}
