# Sistema de Gestión de Vacantes Aplicadas

Aplicación full stack para llevar el registro de las ofertas de trabajo a las que
te postulaste: guarda cada vacante, su enlace y si la empresa ya respondió.

- **Backend:** NestJS + TypeORM + SQLite (`backend/`).
- **Frontend:** React + TypeScript + Vite (`frontend/`).
- **Esquema de referencia:** `DDBB.sql`.

## Requisitos

- Node.js 22.12 o superior
- npm

## Inicio rápido en Windows (doble clic)

Haz doble clic en **`iniciar-app.bat`**. El script:

1. Instala las dependencias si faltan.
2. Abre el backend y el frontend, cada uno en su propia ventana.
3. Espera a que la interfaz esté lista y abre `http://localhost:5173` en el navegador.

Para apagar ambos servidores, haz doble clic en **`detener-app.bat`**.

## Cómo ejecutar en local (manual)

Instala y levanta la API en una terminal:

```bash
cd backend
npm install
npm run start:dev
```

La API queda en `http://localhost:3000` y crea/actualiza la base SQLite en
`backend/data/vacantes.db` al arrancar.

En otra terminal, instala y levanta la interfaz:

```bash
cd frontend
npm install
npm run dev
```

Abre `http://localhost:5173`. El frontend usa `http://localhost:3000` por
defecto; si la API corre en otro puerto, copia `frontend/.env.example` a
`frontend/.env` y ajusta `VITE_API_URL`.

## API

| Método   | Ruta            | Descripción                       |
| -------- | --------------- | --------------------------------- |
| `GET`    | `/vacantes`     | Lista todas las vacantes          |
| `POST`   | `/vacantes`     | Crea una vacante                  |
| `GET`    | `/vacantes/:id` | Obtiene una vacante               |
| `PATCH`  | `/vacantes/:id` | Actualiza campos enviados         |
| `DELETE` | `/vacantes/:id` | Elimina una vacante               |

Campos: `nombre`, `descripcion`, `link`, `fechaAplicacion` (`YYYY-MM-DD`),
`respondieron` (booleano), `tipoVacante` (`1` remoto, `2` híbrido, `3`
presencial), `ubicacion` y `area` (`1` frontend, `2` backend, `3` fullstack,
`4` móvil).

## Pruebas y verificación

```bash
# backend
cd backend
npm test
npm run test:e2e
npm run lint

# frontend
cd frontend
npm run lint
npm run build
```

## Estructura

```
backend/   API REST, entidad, DTOs, migraciones y pruebas
frontend/  SPA: tarjetas, filtros, búsqueda, formulario y notificaciones
DDBB.sql   Esquema documentado de la base de datos
```
