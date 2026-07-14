import Usuario from '../models/Usuario.js'
import { CATEGORIAS, iconoDeCategoria, categoriaDeHabilidad } from '../utils/categorias.js'

// @route  GET /api/categorias
// @acceso Público (alimenta el SkillsGrid del landing)
export async function listarCategorias(req, res) {
  try {
    const usuarios = await Usuario.find({}, 'ensena aprende')

    const conteos = Object.fromEntries(Object.keys(CATEGORIAS).map(c => [c, new Set()]))

    usuarios.forEach(u => {
      const habilidades = [...u.ensena, ...u.aprende]
      habilidades.forEach(h => {
        const categoria = categoriaDeHabilidad(h)
        if (categoria) conteos[categoria].add(String(u._id))
      })
    })

    const categorias = Object.entries(conteos).map(([nombre, set]) => ({
      nombre,
      icono: iconoDeCategoria(nombre),
      count: set.size,
    }))

    res.json({ categorias })
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener categorías', error: error.message })
  }
}
