import express from 'express';
import { EspecialidadController } from '../controllers/especialidad.controller.js';

const router = express.Router();
const especialidadController = new EspecialidadController();

/**
 * @openapi
 * /especialidades:
 *   get:
 *     summary: Obtener todas las especialidades
 *     tags: [Especialidades]
 *     responses:
 *       200:
 *         description: Lista de especialidades
 *   post:
 *     summary: Crear una especialidad
 *     tags: [Especialidades]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombre]
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: "Cardiología"
 *               duracionTurnoEnMins:
 *                 type: number
 *                 example: 30
 *               costoConsulta:
 *                 type: number
 *                 example: 5000
 *     responses:
 *       201:
 *         description: Especialidad creada
 *       400:
 *         description: Error de validación
 */
router.get('/', (req, res) => especialidadController.obtenerTodos(req, res));
router.post('/', (req, res) => especialidadController.crear(req, res));

/**
 * @openapi
 * /especialidades/{especialidadId}:
 *   get:
 *     summary: Obtener una especialidad por ID
 *     tags: [Especialidades]
 *     parameters:
 *       - in: path
 *         name: especialidadId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Especialidad encontrada
 *       404:
 *         description: Especialidad no encontrada
 *   patch:
 *     summary: Actualizar una especialidad
 *     tags: [Especialidades]
 *     parameters:
 *       - in: path
 *         name: especialidadId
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
 *               duracionTurnoEnMins:
 *                 type: number
 *               costoConsulta:
 *                 type: number
 *     responses:
 *       200:
 *         description: Especialidad actualizada
 *       404:
 *         description: Especialidad no encontrada
 *   delete:
 *     summary: Eliminar una especialidad
 *     tags: [Especialidades]
 *     parameters:
 *       - in: path
 *         name: especialidadId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Especialidad eliminada
 *       404:
 *         description: Especialidad no encontrada
 */
router.get('/:especialidadId', (req, res) => especialidadController.obtenerPorId(req, res));
router.patch('/:especialidadId', (req, res) => especialidadController.actualizar(req, res));
router.delete('/:especialidadId', (req, res) => especialidadController.eliminar(req, res));

export default router;
