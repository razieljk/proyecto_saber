import { Router } from 'express'
import { listarUsuarios, obtenerUsuario, actualizarMiPerfil } from '../controllers/usuarioController.js'
import { proteger } from '../middleware/auth.js'

const router = Router()
/**
 * @swagger
 * /api/usuarios:
 *   get:
 *     summary: Listar usuarios
 *     tags: [Usuarios]
 *     responses:
 *       200:
 *         description: Lista de usuarios obtenida exitosamente
 */
router.get('/', listarUsuarios)
/**
 * @swagger
 * /api/usuarios/me:
 *   put:
 *     summary: Actualizar el perfil del usuario autenticado
 *     tags: [Usuarios]
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PerfilUsuario'
 *     responses:
 *       200:
 *         description: Perfil actualizado exitosamente
 *       400:
 *         description: Datos del perfil inválidos
 */
router.put('/me', proteger, actualizarMiPerfil)
/**
 * @swagger
 * /api/usuarios/{id}:
 *   get:
 *     summary: Obtener información de un usuario específico
 *     tags: [Usuarios]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Información del usuario obtenida exitosamente
 */
router.get('/:id', obtenerUsuario)

export default router
