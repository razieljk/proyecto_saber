import { Router } from 'express'
import { registro, login, perfilActual } from '../controllers/authController.js'
import { proteger } from '../middleware/auth.js'

const router = Router()

router.post('/registro', registro)
router.post('/login', login)
router.get('/perfil', proteger, perfilActual)

export default router
