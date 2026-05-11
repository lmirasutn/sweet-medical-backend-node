import express from 'express';
import { SedeController } from '../controllers/sede.controller.js';

const router = express.Router();
const sedeController = new SedeController();

/**
 * @openapi
 * /sedes:
 *   get:
 *     summary: Obtener todas las sedes
 *     tags: [Sedes]
 *     responses:
 *       200:
 *         description: Lista de sedes
 *   post:
 *     summary: Crear una sede
 *     tags: [Sedes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombre, direccion]
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: "Sede Centro"
 *               direccion:
 *                 type: string
 *                 example: "Av. Corrientes 1234"
 *     responses:
 *       201:
 *         description: Sede creada
 *       400:
 *         description: Error de validación
 */
router.get('/', (req, res) => sedeController.obtenerTodos(req, res));
router.post('/', (req, res) => sedeController.crear(req, res));


/**
 * @openapi
 * /sedes/{sedeId}:
 *   get:
 *     summary: Obtener una sede por ID
 *     tags: [Sedes]
 *     parameters:
 *       - in: path
 *         name: sedeId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Sede encontrada
 *       404:
 *         description: Sede no encontrada
 *   patch:
 *     summary: Actualizar una sede
 *     tags: [Sedes]
 *     parameters:
 *       - in: path
 *         name: sedeId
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
 *               direccion:
 *                 type: string
 *     responses:
 *       200:
 *         description: Sede actualizada
 *       404:
 *         description: Sede no encontrada
 *   delete:
 *     summary: Eliminar una sede
 *     tags: [Sedes]
 *     parameters:
 *       - in: path
 *         name: sedeId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Sede eliminada
 *       404:
 *         description: Sede no encontrada
 */
router.get('/:sedeId', (req, res) => sedeController.obtenerPorId(req, res));
router.patch('/:sedeId', (req, res) => sedeController.actualizar(req, res));
router.delete('/:sedeId', (req, res) => sedeController.eliminar(req, res));

export default router;
