import Usuario from '../models/Usuario.js'

// @route  GET /api/usuarios?busqueda=texto
// @acceso Público (alimenta la página Explorar)
export async function listarUsuarios(req, res) {
  try {
    const { busqueda } = req.query
    const filtro = {}

    if (busqueda) {
      const regex = new RegExp(busqueda, 'i')
      filtro.$or = [{ nombre: regex }, { ensena: regex }, { aprende: regex }]
    }

    const usuarios = await Usuario.find(filtro).sort({ rating: -1 })
    res.json({ usuarios })
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al listar usuarios', error: error.message })
  }
}

// @route  GET /api/usuarios/:id
// @acceso Público
export async function obtenerUsuario(req, res) {
  try {
    const usuario = await Usuario.findById(req.params.id)
    if (!usuario) {
      return res.status(404).json({ mensaje: 'Usuario no encontrado' })
    }
    res.json({ usuario })
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener el usuario', error: error.message })
  }
}

// @route  PUT /api/usuarios/me
// @acceso Privado (para la pantalla de Perfil, botón "Editar perfil")
export async function actualizarMiPerfil(req, res) {
  try {
    const camposPermitidos = ['nombre', 'ubicacion', 'avatarColor', 'ensena', 'aprende']
    const actualizaciones = {}

    for (const campo of camposPermitidos) {
      if (req.body[campo] !== undefined) actualizaciones[campo] = req.body[campo]
    }

    const usuario = await Usuario.findByIdAndUpdate(req.usuario._id, actualizaciones, {
      new: true,
      runValidators: true,
    })

    res.json({ usuario })
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar el perfil', error: error.message })
  }
}
