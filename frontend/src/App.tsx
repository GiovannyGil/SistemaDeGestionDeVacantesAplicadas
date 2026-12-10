import { useCallback, useMemo, useState } from 'react'
import { mensajeDeError } from './api/vacantes'
import { BarraFiltros } from './components/BarraFiltros'
import { ConfirmarEliminacion } from './components/ConfirmarEliminacion'
import { FormularioVacante } from './components/FormularioVacante'
import { IconoAlerta, IconoMas } from './components/Icons'
import { Resumen } from './components/Resumen'
import { TarjetaVacante } from './components/TarjetaVacante'
import { Toasts } from './components/Toasts'
import { etiquetaArea, etiquetaTipo } from './constants/vacantes'
import { useVacantes } from './hooks/useVacantes'
import type {
  AreaVacante,
  FiltroEstado,
  TipoVacante,
  Toast,
  Vacante,
  VacantePayload,
} from './types/vacante'
import './App.css'

export default function App() {
  const {
    vacantes,
    cargando,
    errorCarga,
    recargar,
    crear,
    actualizar,
    eliminar,
  } = useVacantes()

  const [busqueda, setBusqueda] = useState('')
  const [filtroEstado, setFiltroEstado] = useState<FiltroEstado>('todas')
  const [filtroArea, setFiltroArea] = useState<AreaVacante | 'todas'>('todas')
  const [filtroTipo, setFiltroTipo] = useState<TipoVacante | 'todos'>('todos')
  const [editor, setEditor] = useState<{ vacante?: Vacante } | null>(null)
  const [porEliminar, setPorEliminar] = useState<Vacante | null>(null)
  const [eliminando, setEliminando] = useState(false)
  const [errorEliminar, setErrorEliminar] = useState<string | null>(null)
  const [ocupadaId, setOcupadaId] = useState<number | null>(null)
  const [toasts, setToasts] = useState<Toast[]>([])

  const notificar = useCallback((mensaje: string, tono: Toast['tono'] = 'ok') => {
    const id = Date.now() + Math.random()
    setToasts((previos) => [...previos, { id, mensaje, tono }])
    window.setTimeout(() => {
      setToasts((previos) => previos.filter((toast) => toast.id !== id))
    }, 4500)
  }, [])

  const respondidas = vacantes.filter((vacante) => vacante.respondieron).length
  const pendientes = vacantes.length - respondidas

  const visibles = useMemo(() => {
    const texto = busqueda.trim().toLowerCase()

    return vacantes.filter((vacante) => {
      if (filtroEstado === 'pendientes' && vacante.respondieron) return false
      if (filtroEstado === 'respondidas' && !vacante.respondieron) return false
      if (filtroArea !== 'todas' && vacante.area !== filtroArea) return false
      if (filtroTipo !== 'todos' && vacante.tipoVacante !== filtroTipo) {
        return false
      }
      if (!texto) return true

      return [
        vacante.nombre,
        vacante.descripcion,
        vacante.ubicacion,
        etiquetaArea(vacante.area),
        etiquetaTipo(vacante.tipoVacante),
      ].some((campo) => campo.toLowerCase().includes(texto))
    })
  }, [vacantes, busqueda, filtroEstado, filtroArea, filtroTipo])

  const hayFiltros =
    busqueda.trim() !== '' ||
    filtroEstado !== 'todas' ||
    filtroArea !== 'todas' ||
    filtroTipo !== 'todos'

  const limpiarFiltros = () => {
    setBusqueda('')
    setFiltroEstado('todas')
    setFiltroArea('todas')
    setFiltroTipo('todos')
  }

  async function guardarVacante(datos: VacantePayload, id?: number) {
    if (id === undefined) {
      await crear(datos)
      notificar('Vacante registrada.')
    } else {
      await actualizar(id, datos)
      notificar('Cambios guardados.')
    }
    setEditor(null)
  }

  async function alternarRespondieron(vacante: Vacante) {
    setOcupadaId(vacante.id)
    try {
      await actualizar(vacante.id, { respondieron: !vacante.respondieron })
      notificar(
        vacante.respondieron
          ? 'Postulación marcada como en espera.'
          : 'Postulación marcada como respondida.',
      )
    } catch (error) {
      notificar(mensajeDeError(error), 'error')
    } finally {
      setOcupadaId(null)
    }
  }

  async function confirmarEliminacion() {
    if (!porEliminar) return
    setEliminando(true)
    setErrorEliminar(null)
    try {
      await eliminar(porEliminar.id)
      notificar('Vacante eliminada.')
      setPorEliminar(null)
    } catch (error) {
      setErrorEliminar(mensajeDeError(error))
    } finally {
      setEliminando(false)
    }
  }

  return (
    <div className="app">
      <header className="encabezado">
        <div className="encabezado__texto">
          <p className="marca">
            Vacantes<span className="marca__punto">.</span>
          </p>
          <h1 className="encabezado__titulo">Postulaciones</h1>
          <p className="encabezado__sub">
            Cada oferta que enviaste, con su estado a la vista.
          </p>
        </div>
        <button
          type="button"
          className="btn btn--primario"
          onClick={() => setEditor({})}
        >
          <IconoMas />
          Nueva vacante
        </button>
      </header>

      <main className="contenido" aria-busy={cargando}>
        <Resumen total={vacantes.length} respondidas={respondidas} />

        <BarraFiltros
          busqueda={busqueda}
          onBusqueda={setBusqueda}
          filtroEstado={filtroEstado}
          onFiltroEstado={setFiltroEstado}
          filtroArea={filtroArea}
          onFiltroArea={setFiltroArea}
          filtroTipo={filtroTipo}
          onFiltroTipo={setFiltroTipo}
          total={vacantes.length}
          pendientes={pendientes}
          respondidas={respondidas}
          hayFiltros={hayFiltros}
          onLimpiar={limpiarFiltros}
        />

        {cargando ? (
          <div className="grilla" aria-label="Cargando vacantes">
            {[0, 1, 2].map((indice) => (
              <div key={indice} className="tarjeta esqueleto">
                <span className="esqueleto__linea esqueleto__linea--corta" />
                <span className="esqueleto__linea esqueleto__linea--titulo" />
                <span className="esqueleto__linea" />
                <span className="esqueleto__linea esqueleto__linea--media" />
              </div>
            ))}
          </div>
        ) : errorCarga ? (
          <div className="aviso-error" role="alert">
            <IconoAlerta size={22} />
            <div>
              <p className="aviso-error__titulo">
                No pudimos cargar las vacantes
              </p>
              <p className="aviso-error__detalle">{errorCarga}</p>
            </div>
            <button
              type="button"
              className="btn btn--fantasma"
              onClick={() => void recargar()}
            >
              Reintentar
            </button>
          </div>
        ) : vacantes.length === 0 ? (
          <EstadoVacio
            titulo="Tu registro está vacío"
            detalle="Agrega la primera oferta que enviaste y lleva el control de a quién le toca responder."
            accion="Registrar primera vacante"
            onAccion={() => setEditor({})}
          />
        ) : visibles.length === 0 ? (
          <EstadoVacio
            titulo="Ningún resultado con estos filtros"
            detalle="Prueba con otra búsqueda o quita los filtros para ver todas tus postulaciones."
            accion="Limpiar filtros"
            onAccion={limpiarFiltros}
          />
        ) : (
          <>
            {hayFiltros ? (
              <p className="resultado">
                {visibles.length} de {vacantes.length} postulaciones
              </p>
            ) : null}
            <section className="grilla" aria-label="Lista de vacantes">
              {visibles.map((vacante) => (
                <TarjetaVacante
                  key={vacante.id}
                  vacante={vacante}
                  ocupada={ocupadaId === vacante.id}
                  onEditar={(seleccionada) =>
                    setEditor({ vacante: seleccionada })
                  }
                  onEliminar={(seleccionada) => {
                    setErrorEliminar(null)
                    setPorEliminar(seleccionada)
                  }}
                  onAlternarRespondieron={(seleccionada) => {
                    void alternarRespondieron(seleccionada)
                  }}
                />
              ))}
            </section>
          </>
        )}
      </main>

      {editor ? (
        <FormularioVacante
          vacante={editor.vacante}
          onGuardar={guardarVacante}
          onCerrar={() => setEditor(null)}
        />
      ) : null}

      {porEliminar ? (
        <ConfirmarEliminacion
          vacante={porEliminar}
          eliminando={eliminando}
          error={errorEliminar}
          onConfirmar={() => void confirmarEliminacion()}
          onCerrar={() => setPorEliminar(null)}
        />
      ) : null}

      <Toasts
        toasts={toasts}
        onDescartar={(id) =>
          setToasts((previos) => previos.filter((toast) => toast.id !== id))
        }
      />
    </div>
  )
}

interface EstadoVacioProps {
  titulo: string
  detalle: string
  accion: string
  onAccion: () => void
}

function EstadoVacio({ titulo, detalle, accion, onAccion }: EstadoVacioProps) {
  return (
    <div className="vacio">
      <span className="vacio__marca" aria-hidden="true">
        +
      </span>
      <h2 className="vacio__titulo">{titulo}</h2>
      <p className="vacio__detalle">{detalle}</p>
      <button type="button" className="btn btn--primario" onClick={onAccion}>
        {accion}
      </button>
    </div>
  )
}
