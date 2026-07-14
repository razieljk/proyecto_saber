import jwt from 'jsonwebtoken'
import Usuario from '../models/Usuario.js'

export async function proteger(req, res, next) {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ mensaje: 'No autorizado, falta el token' })
    }

    const token = authHeader.split(' ')[1]
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    const usuario = await Usuario.findById(decoded.id)
    if (!usuario) {
      return res.status(401).json({ mensaje: 'El usuario del token ya no existe' })
    }

    req.usuario = usuario
    next()
  } catch (error) {
    return res.status(401).json({ mensaje: 'Token inválido o expirado' })
  }
}
