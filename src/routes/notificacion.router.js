import express from "express";
import {NotificacionController} from "../controllers/notificacion.controller.js"

const router = express.Router();
const notificacionController = new NotificacionController();

/**
 * @openapi
 * /notificaciones/sin-leer/{usuarioId}:
 *   get:
 *     summary: Obtener notificaciones sin leer de un usuario
 *     tags: [Notificaciones]
 *     parameters:
 *       - in: path
 *         name: usuarioId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de notificaciones sin leer
 *       400:
 *         description: usuarioId requerido
 */
router.get("/sin-leer/:usuarioId", (req, res) =>
    notificacionController.obtenerSinLeer(req, res)
);

/**
 * @openapi
 * /notificaciones/leidas/{usuarioId}:
 *   get:
 *     summary: Obtener notificaciones leídas de un usuario
 *     tags: [Notificaciones]
 *     parameters:
 *       - in: path
 *         name: usuarioId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de notificaciones leídas
 *       400:
 *         description: usuarioId requerido
 */
router.get("/leidas/:usuarioId", (req, res) =>
    notificacionController.obtenerLeidas(req, res)
);

/**
 * @openapi
 * /notificaciones/{notificacionId}/marcar-leida:
 *   patch:
 *     summary: Marcar una notificación como leída
 *     tags: [Notificaciones]
 *     parameters:
 *       - in: path
 *         name: notificacionId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Notificación marcada como leída
 *       404:
 *         description: Notificación no encontrada
 */
router.patch("/:notificacionId/marcar-leida", (req, res) =>
    notificacionController.marcarComoLeida(req, res)
);

export default router;
