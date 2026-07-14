import Usuario from '../models/Usuario.js'
import { generarToken } from '../utils/generarToken.js'

// @route  POST /api/auth/registro
// @acceso Público
export async function registro(req, res) {
  try {
    const { nombre, email, password, ensena, aprende, ubicacion } = req.body

    if (!nombre || !email || !password) {
      return res.status(400).json({ mensaje: 'Nombre, correo y contraseña son obligatorios' })
    }

    if (password.length < 8) {
      return res.status(400).json({ mensaje: 'La contraseña debe tener al menos 8 caracteres' })
    }

    const existe = await Usuario.findOne({ email: email.toLowerCase() })
    if (existe) {
      return res.status(409).json({ mensaje: 'Ya existe una cuenta con ese correo' })
    }

    const usuario = await Usuario.create({
      nombre,
      email,
      password,
      ubicacion,
      ensena: ensena || [],
      aprende: aprende || [],
    })

    res.status(201).json({
      usuario,
      token: generarToken(usuario._id),
    })
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al registrar el usuario', error: error.message })
  }
}

// @route  POST /api/auth/login
// @acceso Público
export async function login(req, res) {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ mensaje: 'Correo y contraseña son obligatorios' })
    }

    const usuario = await Usuario.findOne({ email: email.toLowerCase() }).select('+password')
    if (!usuario) {
      return res.status(401).json({ mensaje: 'Credenciales inválidas' })
    }

    const passwordCorrecta = await usuario.compararPassword(password)
    if (!passwordCorrecta) {
      return res.status(401).json({ mensaje: 'Credenciales inválidas' })
    }

    usuario.password = undefined

    res.json({
      usuario,
      token: generarToken(usuario._id),
    })
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al iniciar sesión', error: error.message })
  }
}

// @route  GET /api/auth/perfil
// @acceso Privado
export async function perfilActual(req, res) {
  res.json({ usuario: req.usuario })
}
