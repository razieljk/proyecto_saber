import { Server } from 'socket.io'
import jwt from 'jsonwebtoken'
import Usuario from '../models/Usuario.js'
import Intercambio from '../models/Intercambio.js'
import Mensaje from '../models/Mensaje.js'

export function iniciarSockets(httpServer) {
  const io = new Server(httpServer, {
    cors: { origin: process.env.CLIENT_URL || '*' },
  })

  // valida el JWT antes de dejar entrar la conexión, igual que el middleware "proteger" de las rutas normales
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token
      if (!token) return next(new Error('No autorizado'))

      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      const usuario = await Usuario.findById(decoded.id)
      if (!usuario) return next(new Error('No autorizado'))

      socket.usuario = usuario
      next()
    } catch {
      next(new Error('Token inválido'))
    }
  })

  io.on('connection', (socket) => {
    socket.on('unirse', async (intercambioId) => {
      const intercambio = await Intercambio.findById(intercambioId)
      if (!intercambio) return

      const esParticipante = [intercambio.solicitante.toString(), intercambio.receptor.toString()].includes(
        String(socket.usuario._id)
      )
      if (!esParticipante) return

      socket.join(`intercambio_${intercambioId}`)
    })

    socket.on('mensaje', async ({ intercambioId, contenido }) => {
      if (!contenido?.trim()) return

      const intercambio = await Intercambio.findById(intercambioId)
      if (!intercambio) return

      const esParticipante = [intercambio.solicitante.toString(), intercambio.receptor.toString()].includes(
        String(socket.usuario._id)
      )
      if (!esParticipante) return

      const mensaje = await Mensaje.create({
        intercambio: intercambioId,
        emisor: socket.usuario._id,
        contenido: contenido.trim(),
      })

      const mensajePoblado = {
        _id: mensaje._id,
        intercambio: intercambioId,
        contenido: mensaje.contenido,
        createdAt: mensaje.createdAt,
        emisor: {
          _id: socket.usuario._id,
          nombre: socket.usuario.nombre,
          avatarColor: socket.usuario.avatarColor,
        },
      }

      io.to(`intercambio_${intercambioId}`).emit('mensaje', mensajePoblado)
    })

    socket.on('escribiendo', ({ intercambioId }) => {
      socket.to(`intercambio_${intercambioId}`).emit('escribiendo', { usuarioId: socket.usuario._id })
    })
  })

  return io
}
