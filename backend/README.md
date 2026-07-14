# Conecta Saberes — Backend

API REST en Node.js + Express + MongoDB (Mongoose) para la plataforma de intercambio de habilidades.

## 1. Instalación

```bash
cd backend
npm install
cp .env.example .env
```

Edita `.env` con tus datos:

```
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/conecta_saberes
JWT_SECRET=cambia_esto_por_un_secreto_largo_y_aleatorio
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

- Si usas **MongoDB local**: instala MongoDB Community Server o usa Docker:
  ```bash
  docker run -d -p 27017:27017 --name mongo-saberes mongo
  ```
- Si usas **MongoDB Atlas** (recomendado si no quieres instalar nada): crea un cluster gratis en https://www.mongodb.com/atlas y pega la cadena de conexión en `MONGO_URI`.

## 2. Levantar el servidor

```bash
npm run dev     # con auto-reload (node --watch)
npm start       # sin auto-reload
```

Deberías ver:
```
✅ MongoDB conectado: ...
🚀 API corriendo en http://localhost:4000
```

## 3. (Opcional) Poblar con datos de ejemplo

Crea los mismos 6 usuarios que estaban quemados en `Explorar.jsx`, para que el frontend tenga datos reales al conectarlo:

```bash
npm run seed
```

## 4. Endpoints

### Auth
| Método | Ruta | Descripción | Auth |
|---|---|---|---|
| POST | `/api/auth/registro` | Crea usuario. Body: `{ nombre, email, password, ensena[], aprende[], ubicacion }` | No |
| POST | `/api/auth/login` | Login. Body: `{ email, password }` | No |
| GET | `/api/auth/perfil` | Usuario autenticado actual | Sí |

### Usuarios
| Método | Ruta | Descripción | Auth |
|---|---|---|---|
| GET | `/api/usuarios?busqueda=texto` | Lista/busca usuarios (para Explorar) | No |
| GET | `/api/usuarios/:id` | Perfil público de un usuario | No |
| PUT | `/api/usuarios/me` | Actualiza mi perfil (nombre, ensena, aprende, etc.) | Sí |

### Intercambios
| Método | Ruta | Descripción | Auth |
|---|---|---|---|
| POST | `/api/intercambios` | Propone un intercambio. Body: `{ receptor, tema, fechaPropuesta }` | Sí |
| GET | `/api/intercambios/me` | Mis intercambios (enviados y recibidos) | Sí |
| PATCH | `/api/intercambios/:id/estado` | Cambia estado: pendiente/programado/completado/cancelado | Sí |

### Categorías
| Método | Ruta | Descripción | Auth |
|---|---|---|---|
| GET | `/api/categorias` | Categorías con conteo de personas (para SkillsGrid) | No |

### Mensajes (chat)
| Método | Ruta | Descripción | Auth |
|---|---|---|---|
| GET | `/api/mensajes/:intercambioId` | Historial de mensajes de un intercambio | Sí |

## 7. Chat en tiempo real (Socket.io)

El mismo servidor de Express levanta Socket.io en el puerto 4000. El cliente se conecta mandando el JWT en `socket.handshake.auth.token`.

Eventos:
- `unirse` (cliente → servidor): `socket.emit('unirse', intercambioId)` — se une a la sala de ese intercambio
- `mensaje` (cliente → servidor): `socket.emit('mensaje', { intercambioId, contenido })` — guarda el mensaje y lo reparte a la sala
- `mensaje` (servidor → cliente): llega a todos los que estén en la sala, incluido quien lo mandó
- `escribiendo` (cliente → servidor → cliente): indicador de "está escribiendo..."

Solo los dos participantes del intercambio pueden unirse a su sala; el servidor lo valida contra la base de datos en cada evento.

## 5. Autenticación

Las rutas privadas esperan un header:
```
Authorization: Bearer <token>
```
El token se obtiene en la respuesta de `/registro` o `/login`.

## 6. Conectar con el frontend

En el frontend, crea un `.env` con:
```
VITE_API_URL=http://localhost:4000/api
```
y usa `fetch(`${import.meta.env.VITE_API_URL}/usuarios`)` (o axios) en tus páginas.
