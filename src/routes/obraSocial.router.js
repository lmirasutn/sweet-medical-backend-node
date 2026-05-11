import express from 'express';
import { ObraSocialController } from '../controllers/obraSocial.controller.js';

const router = express.Router();
const obraSocialController = new ObraSocialController();

/**
 * @openapi
 * /obras-sociales:
 *   get:
 *     summary: Obtener todas las obras sociales
 *     tags: [Obras Sociales]
 *     responses:
 *       200:
 *         description: Lista de obras sociales
 *   post:
 *     summary: Crear una obra social
 *     tags: [Obras Sociales]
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
 *                 example: "OSDE"
 *               planes:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     nombre:
 *                       type: string
 *                       example: "Plan 210"
 *     responses:
 *       201:
 *         description: Obra social creada
 *       400:
 *         description: Error de validación
 */
router.get('/', (req, res) => obraSocialController.obtenerTodos(req, res));
router.post('/', (req, res) => obraSocialController.crear(req, res));


/**
 * @openapi
 * /obras-sociales/{obraSocialId}:
 *   get:
 *     summary: Obtener una obra social por ID
 *     tags: [Obras Sociales]
 *     parameters:
 *       - in: path
 *         name: obraSocialId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Obra social encontrada
 *       404:
 *         description: Obra social no encontrada
 *   patch:
 *     summary: Actualizar una obra social
 *     tags: [Obras Sociales]
 *     parameters:
 *       - in: path
 *         name: obraSocialId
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
 *     responses:
 *       200:
 *         description: Obra social actualizada
 *       404:
 *         description: Obra social no encontrada
 *   delete:
 *     summary: Eliminar una obra social
 *     tags: [Obras Sociales]
 *     parameters:
 *       - in: path
 *         name: obraSocialId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Obra social eliminada
 *       404:
 *         description: Obra social no encontrada
 */
router.get('/:obraSocialId', (req, res) => obraSocialController.obtenerPorId(req, res));
router.patch('/:obraSocialId', (req, res) => obraSocialController.actualizar(req, res));
router.delete('/:obraSocialId', (req, res) => obraSocialController.eliminar(req, res));

export default router;
