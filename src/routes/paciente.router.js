import express from 'express';
import { PacienteController } from '../controllers/paciente.controller.js';

const router = express.Router();
const pacienteController = new PacienteController();

/**
 * @openapi
 * /pacientes:
 *   get:
 *     summary: Obtener todos los pacientes
 *     tags: [Pacientes]
 *     responses:
 *       200:
 *         description: Lista de pacientes
 */
router.get('/', (req, res) =>
    pacienteController.obtenerTodos(req, res)
);

/**
 * @openapi
 * /pacientes/{pacienteId}:
 *   get:
 *     summary: Obtener un paciente por ID
 *     tags: [Pacientes]
 *     parameters:
 *       - in: path
 *         name: pacienteId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Datos del paciente
 *       404:
 *         description: Paciente no encontrado
 */
router.get('/:pacienteId', (req, res) =>
    pacienteController.obtenerPorId(req, res)
);

/**
 * @openapi
 * /pacientes:
 *   post:
 *     summary: Crear un paciente
 *     tags: [Pacientes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombreUsuario, password, dni, nombre, obraSocialId, planId]
 *             properties:
 *               nombreUsuario:
 *                 type: string
 *                 example: "juan.perez"
 *               password:
 *                 type: string
 *                 example: "pass1234"
 *               dni:
 *                 type: string
 *                 example: "30123456"
 *               nombre:
 *                 type: string
 *                 example: "Juan Pérez"
 *               obraSocialId:
 *                 type: string
 *                 example: "664f1a2b3c4d5e6f7a8b9c20"
 *               planId:
 *                 type: string
 *                 example: "664f1a2b3c4d5e6f7a8b9c21"
 *     responses:
 *       201:
 *         description: Paciente creado
 *       400:
 *         description: Nombre de usuario o DNI ya en uso
 */
router.post('/', (req, res) =>
    pacienteController.crear(req, res)
);

/**
 * @openapi
 * /pacientes/{pacienteId}:
 *   patch:
 *     summary: Actualizar datos de un paciente
 *     tags: [Pacientes]
 *     parameters:
 *       - in: path
 *         name: pacienteId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *               obraSocial:
 *                 type: string
 *               plan:
 *                 type: string
 *     responses:
 *       200:
 *         description: Paciente actualizado
 *       404:
 *         description: Paciente no encontrado
 */
router.patch('/:pacienteId', (req, res) =>
    pacienteController.actualizar(req, res)
);

/**
 * @openapi
 * /pacientes/{pacienteId}:
 *   delete:
 *     summary: Eliminar un paciente
 *     tags: [Pacientes]
 *     parameters:
 *       - in: path
 *         name: pacienteId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Paciente eliminado
 *       404:
 *         description: Paciente no encontrado
 */
router.delete('/:pacienteId', (req, res) =>
    pacienteController.eliminar(req, res)
);

/**
 * @openapi
 * /pacientes/{pacienteId}/turnos:
 *   get:
 *     summary: Obtener historial de turnos de un paciente
 *     tags: [Pacientes]
 *     parameters:
 *       - in: path
 *         name: pacienteId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de turnos del paciente
 *       404:
 *         description: Paciente no encontrado
 */
router.get('/:pacienteId/turnos', (req, res) =>
    pacienteController.obtenerHistorialTurnos(req, res)
);

export default router;
