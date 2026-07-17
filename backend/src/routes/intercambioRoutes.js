import { Router } from 'express'
import { crearIntercambio, misIntercambios, actualizarEstado } from '../controllers/intercambioController.js'
import { proteger } from '../middleware/auth.js'

const router = Router()

router.use(proteger) // todas las rutas de intercambios requieren sesión
/**
 * @swagger
 * /api/intercambios:
 *   post:
 *     summary: Crear un nuevo intercambio
 *     tags: [Intercambios]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Intercambio'
 *     responses:
 *       201:
 *         description: Intercambio creado exitosamente
 *       400:
 *         description: Datos del intercambio inválidos
 */
router.post('/', crearIntercambio)
/**
 * @swagger
 * /api/intercambios/me:
 *   get:
 *     summary: Listar mis intercambios
 *     tags: [Intercambios]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Lista de mis intercambios obtenida exitosamente
 */
router.get('/me', misIntercambios)
/**
 * @swagger
 * /api/intercambios/{id}/estado:
 *   patch:
 *     summary: Actualizar el estado de un intercambio
 *     tags: [Intercambios]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/EstadoIntercambio'
 */
router.patch('/:id/estado', actualizarEstado)

export default router
