# SoporteIA — Plataforma de soporte con chat en tiempo real

> 🚧 **Proyecto en desarrollo activo.** La base de autenticación, tickets y mensajería en tiempo real está funcionando; la capa de IA para respuestas automáticas es la siguiente fase.

Sistema de mesa de ayuda (help desk) donde los usuarios inician sesión, crean tickets de soporte y conversan en tiempo real mediante chat. Pensado para evolucionar hacia un asistente de soporte con IA.

## Stack

| Capa | Tecnologías |
|---|---|
| **Frontend** | React 19, Vite 8, Tailwind CSS 4, Socket.IO Client |
| **Backend** | Node.js (ESM), Express 5, Socket.IO, JWT, MySQL (`mysql2/promise`) |
| **Base de datos** | MySQL 8 |
| **Infra local** | Docker Compose (MySQL + backend + frontend con hot reload) |

## Arquitectura

```
┌──────────────────────────────┐
│  Frontend · React + Vite     │  :5173
│  Login · Tickets · Chat      │
└──────────────┬───────────────┘
               │ REST (/api) + WebSocket (Socket.IO)
               ▼
┌──────────────────────────────┐
│  Backend · Express + Socket.IO│  :3000
│  JWT auth · tickets · chat    │
└──────────────┬───────────────┘
               │ mysql2 pool
               ▼
┌──────────────────────────────┐
│  MySQL 8 · db `soporteia`    │  :3307 (host) / :3306 (contenedor)
└──────────────────────────────┘
```

## Funcionalidades actuales

- [x] Login de usuarios con contraseña y emisión de **JWT** (7 días)
- [x] Middleware de autenticación para REST y handshake de **Socket.IO**
- [x] Creación de **tickets** de soporte en tiempo real (evento `ChatRequest`)
- [x] Listado de tickets y de chats del usuario autenticado
- [x] Mensajería en tiempo real entre clientes (evento `message`) con persistencia en MySQL
- [ ] Persistencia de mensajes por chat y aceptación de tickets desde el panel (en progreso)
- [ ] Respuestas automáticas con IA (planificado)

## Estructura del repositorio

```
SoporteIA/
├── docker-compose.yml          # MySQL + backend + frontend
├── init.sql                    # Esquema y datos de demo
├── SupportIA-Backend/
│   ├── Dockerfile
│   └── src/
│       ├── app.js / server.js  # Express + Socket.IO
│       ├── config/db.js        # Pool de MySQL
│       ├── routes/             # /api/*
│       ├── controllers/        # login, chats, mensajes, tickets, ping
│       ├── middlewares/        # verifyToken (REST + socket)
│       └── sockets/            # Eventos de Socket.IO
└── SupportIA-Frontend/
    ├── Dockerfile.dev
    └── src/                    # App, Login, TiketList, Chat
```

## Cómo ejecutarlo

Requisitos: [Docker Desktop](https://www.docker.com/products/docker-desktop/).

```bash
docker compose up --build
```

| Servicio | URL |
|---|---|
| Frontend | http://localhost:5173 |
| API | http://localhost:3000/api/ping |
| MySQL | localhost:3307 (base `soporteia`) |

**Usuario de demo:** `user1` / `1234` (definido en `init.sql`, solo para desarrollo).

### Ejecución sin Docker (opcional)

```bash
# 1. Solo la base de datos
docker compose up -d db

# 2. Backend (en SupportIA-Backend/)
npm install
npm run dev

# 3. Frontend (en SupportIA-Frontend/)
npm install
npm run dev
```

> En este modo, ajustá `host`/`port` en `SupportIA-Backend/src/config/db.js` para apuntar a `localhost:3307`.

## API REST

| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| `POST` | `/api/login` | — | Inicia sesión y devuelve `{ token }` |
| `GET` | `/api/ping` | — | Health check |
| `GET` | `/api/tikets` | Bearer JWT | Lista todos los tickets |
| `GET` | `/api/chats` | Bearer JWT | Chats del usuario autenticado |
| `POST` | `/api/save/message` | — | Guarda un mensaje |
| `GET` | `/api/messages` | — | Lista los mensajes |

## Eventos Socket.IO

El handshake requiere `auth: { token }` (JWT).

| Evento | Dirección | Descripción |
|---|---|---|
| `ChatRequest` | cliente → servidor | Crea un ticket para el usuario y lo difunde con `username` e `id` |
| `CreateChat` | cliente → servidor | Crea un chat asociado al usuario |
| `message` | bidireccional | Envía y difunde un mensaje en tiempo real |
| `ticketError` | servidor → cliente | Error al crear un ticket |

## Notas de desarrollo

- La configuración de base de datos y el secreto JWT están pensados **solo para entorno local**. Antes de desplegar: mover credenciales a variables de entorno y usar contraseñas hasheadas (bcrypt/argon2).
- `docker-compose.yml` monta el código como volumen para hot reload (`nodemon -L` y Vite con polling).

## Próximos pasos

- Persistencia de mensajes por chat (`chat_id`) y aceptación de tickets desde el panel.
- Asignación de tickets a agentes y estados.
- Integración de IA para respuestas automáticas de primer nivel.
- Tests y despliegue.
