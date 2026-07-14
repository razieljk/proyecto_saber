import { Router } from 'express'
import { historialMensajes } from '../controllers/mensajeController.js'
import { proteger } from '../middleware/auth.js'

const router = Router()

router.get('/:intercambioId', proteger, historialMensajes)

export default router
