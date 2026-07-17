import { Router } from 'express'
import { historialMensajes } from '../controllers/mensajeController.js'
import { proteger } from '../middleware/auth.js'

const router = Router()
/**
 * @swagger
 * /api/mensajes/{intercambioId}:
 *   get:
 *     summary: Obtener historial de mensajes de un intercambio
 *     tags: [Mensajes]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - name: intercambioId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Historial de mensajes obtenido exitosamente
 *       401:
 *         description: No autorizado
 */
router.get('/:intercambioId', proteger, historialMensajes)

export default router
