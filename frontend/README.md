# Gestor de postulaciones · Frontend

Interfaz en React 19 + TypeScript + Vite para el backend NestJS de
`SistemaDeGestionDeVacantesAplicadas`.

Permite registrar vacantes, verlas en tarjetas, filtrarlas por estado, área y
tipo, buscar por texto, marcar si ya respondieron, editar con PATCH y eliminar.

## Requisitos

- Node.js 22.12 o superior
- El backend corriendo (ver `../backend/README.md`)

## Puesta en marcha

En una terminal, levanta la API:

```bash
cd ../backend
npm install
npm run start:dev
```

En otra terminal, levanta el frontend:

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`. El backend escucha en `http://localhost:3000` y ya
tiene CORS habilitado.

Si la API corre en otro puerto, copia `.env.example` a `.env` y ajusta
`VITE_API_URL`:

```bash
cp .env.example .env
```

## Scripts

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm run build` | Chequeo de tipos y build de producción en `dist/` |
| `npm run preview` | Sirve el build de producción localmente |
| `npm run lint` | ESLint |

## Estructura

```
src/
├── api/vacantes.ts          # cliente HTTP y manejo de errores
├── components/              # UI: tarjetas, filtros, modales, avisos
├── constants/vacantes.ts    # etiquetas de tipo y área
├── hooks/useVacantes.ts     # estado y CRUD contra la API
├── lib/format.ts            # fechas, URLs y orden
├── types/vacante.ts         # contratos que devuelve la API
├── App.tsx
├── App.css
└── index.css                # variables de diseño y estilos base
```

## API utilizada

| Método | Ruta | Uso |
| --- | --- | --- |
| `GET` | `/vacantes` | Listado |
| `POST` | `/vacantes` | Crear |
| `PATCH` | `/vacantes/:id` | Actualizar campos |
| `DELETE` | `/vacantes/:id` | Eliminar |

Los `tipoVacante` y `area` son numéricos: `1/2/3` para remoto, híbrido y
presencial; `1/2/3/4` para frontend, backend, fullstack y móvil.
