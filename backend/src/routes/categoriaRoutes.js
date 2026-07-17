import { Router } from 'express'
import { listarCategorias } from '../controllers/categoriaController.js'

const router = Router()
/**
 * @swagger
 * /api/categorias:
 *   get:
 *     summary: Listar categorías
 *     tags: [Categorías]
 *     responses:
 *       200:
 *         description: Lista de categorías obtenida exitosamente
 */
router.get('/', listarCategorias)

export default router
