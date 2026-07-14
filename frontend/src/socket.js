import { io } from 'socket.io-client'

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:4000'

let socket = null

export function conectarSocket(token) {
  if (socket) socket.disconnect()
  socket = io(SOCKET_URL, { auth: { token } })
  return socket
}

export function getSocket() {
  return socket
}

export function desconectarSocket() {
  socket?.disconnect()
  socket = null
}
