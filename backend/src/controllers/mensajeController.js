import Mensaje from '../models/Mensaje.js'
import Intercambio from '../models/Intercambio.js'

// @route  GET /api/mensajes/:intercambioId
// @acceso Privado (solo los dos participantes del intercambio)
export async function historialMensajes(req, res) {
  try {
    const { intercambioId } = req.params

    const intercambio = await Intercambio.findById(intercambioId)
    if (!intercambio) {
      return res.status(404).json({ mensaje: 'Intercambio no encontrado' })
    }

    const esParticipante = [intercambio.solicitante.toString(), intercambio.receptor.toString()].includes(
      String(req.usuario._id)
    )
    if (!esParticipante) {
      return res.status(403).json({ mensaje: 'No tienes acceso a este chat' })
    }

    const mensajes = await Mensaje.find({ intercambio: intercambioId })
      .populate('emisor', 'nombre avatarColor')
      .sort({ createdAt: 1 })

    res.json({ mensajes })
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener el historial', error: error.message })
  }
}
