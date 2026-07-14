import { Router } from 'express'
import { listarUsuarios, obtenerUsuario, actualizarMiPerfil } from '../controllers/usuarioController.js'
import { proteger } from '../middleware/auth.js'

const router = Router()

router.get('/', listarUsuarios)
router.put('/me', proteger, actualizarMiPerfil)
router.get('/:id', obtenerUsuario)

export default router
