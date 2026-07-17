import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { createServer } from 'http'
import { connectDB } from './config/db.js'
import { iniciarSockets } from './sockets/chat.js'
import swaggerUi from 'swagger-ui-express'
import swaggerSpec from './swagger.js'
import authRoutes from './routes/authRoutes.js'
import usuarioRoutes from './routes/usuarioRoutes.js'
import intercambioRoutes from './routes/intercambioRoutes.js'
import categoriaRoutes from './routes/categoriaRoutes.js'
import mensajeRoutes from './routes/mensajeRoutes.js'

dotenv.config()

await connectDB()

const app = express()
const httpServer = createServer(app)

app.use(cors({ origin: process.env.CLIENT_URL || '*' }))
app.use(express.json())
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/api/health', (req, res) => res.json({ ok: true, servicio: 'conecta-saberes-api' }))

app.use('/api/auth', authRoutes)
app.use('/api/usuarios', usuarioRoutes)
app.use('/api/intercambios', intercambioRoutes)
app.use('/api/categorias', categoriaRoutes)
app.use('/api/mensajes', mensajeRoutes)

app.use((req, res) => {
  res.status(404).json({ mensaje: 'Ruta no encontrada' })
})

app.use((err, req, res, next) => {
  console.error(err)
  res.status(err.status || 500).json({ mensaje: err.message || 'Error interno del servidor' })
})

iniciarSockets(httpServer)

const PORT = process.env.PORT || 4000
httpServer.listen(PORT, () => {
  console.log(`🚀 API + sockets corriendo en http://localhost:${PORT}`)
})
