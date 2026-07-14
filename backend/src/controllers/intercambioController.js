import Intercambio from '../models/Intercambio.js'
import Usuario from '../models/Usuario.js'

// @route  POST /api/intercambios
// @acceso Privado (botón "Proponer intercambio" en Explorar)
export async function crearIntercambio(req, res) {
  try {
    const { receptor, tema, fechaPropuesta } = req.body

    if (!receptor || !tema) {
      return res.status(400).json({ mensaje: 'receptor y tema son obligatorios' })
    }

    if (receptor === String(req.usuario._id)) {
      return res.status(400).json({ mensaje: 'No puedes proponerte un intercambio a ti mismo' })
    }

    const intercambio = await Intercambio.create({
      solicitante: req.usuario._id,
      receptor,
      tema,
      fechaPropuesta,
    })

    res.status(201).json({ intercambio })
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear el intercambio', error: error.message })
  }
}

// @route  GET /api/intercambios/me
// @acceso Privado (sección "Mis intercambios" del Perfil)
export async function misIntercambios(req, res) {
  try {
    const intercambios = await Intercambio.find({
      $or: [{ solicitante: req.usuario._id }, { receptor: req.usuario._id }],
    })
      .populate('solicitante', 'nombre avatarColor')
      .populate('receptor', 'nombre avatarColor')
      .sort({ createdAt: -1 })

    res.json({ intercambios })
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener los intercambios', error: error.message })
  }
}

// @route  PATCH /api/intercambios/:id/estado
// @acceso Privado (solo participantes del intercambio)
export async function actualizarEstado(req, res) {
  try {
    const { estado } = req.body
    const estadosValidos = ['pendiente', 'programado', 'completado', 'cancelado']

    if (!estadosValidos.includes(estado)) {
      return res.status(400).json({ mensaje: `estado debe ser uno de: ${estadosValidos.join(', ')}` })
    }

    const intercambio = await Intercambio.findById(req.params.id)
    if (!intercambio) {
      return res.status(404).json({ mensaje: 'Intercambio no encontrado' })
    }

    const esParticipante = [intercambio.solicitante.toString(), intercambio.receptor.toString()].includes(
      String(req.usuario._id)
    )
    if (!esParticipante) {
      return res.status(403).json({ mensaje: 'No tienes permiso sobre este intercambio' })
    }

    const yaEstabaCompletado = intercambio.estado === 'completado'

    intercambio.estado = estado
    await intercambio.save()

    // solo suma sesiones la primera vez que se marca como completado, para no inflar el contador
    if (estado === 'completado' && !yaEstabaCompletado) {
      await Usuario.updateMany(
        { _id: { $in: [intercambio.solicitante, intercambio.receptor] } },
        { $inc: { sesiones: 1 } }
      )
    }

    await intercambio.populate([
      { path: 'solicitante', select: 'nombre avatarColor' },
      { path: 'receptor', select: 'nombre avatarColor' },
    ])

    res.json({ intercambio })
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar el intercambio', error: error.message })
  }
}
