import { Router } from 'express'
import { crearIntercambio, misIntercambios, actualizarEstado } from '../controllers/intercambioController.js'
import { proteger } from '../middleware/auth.js'

const router = Router()

router.use(proteger) // todas las rutas de intercambios requieren sesión

router.post('/', crearIntercambio)
router.get('/me', misIntercambios)
router.patch('/:id/estado', actualizarEstado)

export default router
