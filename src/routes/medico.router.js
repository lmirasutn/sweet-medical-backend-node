import express from "express";
import { MedicoController } from "../controllers/medico.controller.js";
import { validarSchema } from "../middlewares/validarCampos.middleware.js";
import { agendaSchema } from "../schemas/validation/agenda.schema.js";
import { disponibilidadMedicoSchema } from "../schemas/validation/disponibilidadMedico.schema.js";

const router = express.Router();
const medicoController = new MedicoController();

// ── CRUD Médicos ──────────────────────────────────────────────────────────────
/**
 * @openapi
 * /medicos:
 *   get:
 *     summary: Obtener todos los médicos
 *     tags: [Médicos]
 *     responses:
 *       200:
 *         description: Lista de médicos
 */
router.get("/", (req, res) =>
    medicoController.obtenerTodos(req, res)
);

/**
 * @openapi
 * /medicos/{medicoId}:
 *   get:
 *     summary: Obtener un médico por ID
 *     tags: [Médicos]
 *     parameters:
 *       - in: path
 *         name: medicoId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Datos del médico
 *       404:
 *         description: Médico no encontrado
 */
router.get("/:medicoId", (req, res) =>
    medicoController.obtenerPorId(req, res)
);

/**
 * @openapi
 * /medicos:
 *   post:
 *     summary: Crear un médico
 *     tags: [Médicos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombreUsuario, password, matricula, nombre]
 *             properties:
 *               nombreUsuario:
 *                 type: string
 *                 example: "dr.house"
 *               password:
 *                 type: string
 *                 example: "pass1234"
 *               matricula:
 *                 type: string
 *                 example: "MN12345"
 *               nombre:
 *                 type: string
 *                 example: "Gregory House"
 *     responses:
 *       201:
 *         description: Médico creado
 *       400:
 *         description: Nombre de usuario o matrícula ya en uso
 */
router.post("/", (req, res) =>
    medicoController.crear(req, res)
);

/**
 * @openapi
 * /medicos/{medicoId}:
 *   patch:
 *     summary: Actualizar datos de un médico
 *     tags: [Médicos]
 *     parameters:
 *       - in: path
 *         name: medicoId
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
 *               matricula:
 *                 type: string
 *     responses:
 *       200:
 *         description: Médico actualizado
 *       404:
 *         description: Médico no encontrado
 */
router.patch("/:medicoId", (req, res) =>
    medicoController.actualizar(req, res)
);

/**
 * @openapi
 * /medicos/{medicoId}:
 *   delete:
 *     summary: Eliminar un médico
 *     tags: [Médicos]
 *     parameters:
 *       - in: path
 *         name: medicoId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Médico eliminado
 *       404:
 *         description: Médico no encontrado
 */
router.delete("/:medicoId", (req, res) =>
    medicoController.eliminar(req, res)
);

// ── Agenda ────────────────────────────────────────────────────────────────────

router.post("/:medicoId/agenda",
  validarSchema(agendaSchema),
  (req, res) => medicoController.crearAgenda(req, res)
);

// ── Gestión de Servicios ──────────────────────────────────────────────────────

/**
 * @openapi
 * /medicos/{medicoId}/especialidades:
 *   post:
 *     summary: Agregar una especialidad al médico
 *     tags: [Médicos]
 *     parameters:
 *       - in: path
 *         name: medicoId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [especialidadId]
 *             properties:
 *               especialidadId:
 *                 type: string
 *                 example: "664f1a2b3c4d5e6f7a8b9c10"
 *     responses:
 *       200:
 *         description: Especialidad agregada
 *       400:
 *         description: El médico ya tiene esa especialidad
 */
router.post("/:medicoId/especialidades", (req, res) =>
  medicoController.agregarEspecialidad(req, res)
);

/**
 * @openapi
 * /medicos/{medicoId}/especialidades/{especialidadId}:
 *   delete:
 *     summary: Quitar una especialidad al médico
 *     tags: [Médicos]
 *     parameters:
 *       - in: path
 *         name: medicoId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: especialidadId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Especialidad eliminada
 *       404:
 *         description: El médico no tiene esa especialidad
 */
router.delete("/:medicoId/especialidades/:especialidadId", (req, res) =>
  medicoController.eliminarEspecialidad(req, res)
);

/**
 * @openapi
 * /medicos/{medicoId}/practicas:
 *   post:
 *     summary: Agregar una práctica al médico
 *     tags: [Médicos]
 *     parameters:
 *       - in: path
 *         name: medicoId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [practicaId]
 *             properties:
 *               practicaId:
 *                 type: string
 *                 example: "664f1a2b3c4d5e6f7a8b9c11"
 *     responses:
 *       200:
 *         description: Práctica agregada
 *       400:
 *         description: El médico ya tiene esa práctica
 */
router.post("/:medicoId/practicas", (req, res) =>
  medicoController.agregarPractica(req, res)
);

/**
 * @openapi
 * /medicos/{medicoId}/practicas/{practicaId}:
 *   delete:
 *     summary: Quitar una práctica al médico
 *     tags: [Médicos]
 *     parameters:
 *       - in: path
 *         name: medicoId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: practicaId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Práctica eliminada
 *       404:
 *         description: El médico no tiene esa práctica
 */
router.delete("/:medicoId/practicas/:practicaId", (req, res) =>
  medicoController.eliminarPractica(req, res)
);

/**
 * @openapi
 * /medicos/{medicoId}/sedes:
 *   post:
 *     summary: Agregar una sede al médico
 *     tags: [Médicos]
 *     parameters:
 *       - in: path
 *         name: medicoId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [sedeId]
 *             properties:
 *               sedeId:
 *                 type: string
 *                 example: "664f1a2b3c4d5e6f7a8b9c0f"
 *     responses:
 *       200:
 *         description: Sede agregada
 *       400:
 *         description: El médico ya atiende en esa sede
 */
router.post("/:medicoId/sedes", (req, res) =>
  medicoController.agregarSede(req, res)
);

/**
 * @openapi
 * /medicos/{medicoId}/sedes/{sedeId}:
 *   delete:
 *     summary: Quitar una sede al médico
 *     tags: [Médicos]
 *     parameters:
 *       - in: path
 *         name: medicoId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: sedeId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Sede eliminada
 *       404:
 *         description: El médico no tiene esa sede
 */
router.delete("/:medicoId/sedes/:sedeId", (req, res) =>
  medicoController.eliminarSede(req, res)
);

/**
 * @openapi
 * /medicos/{medicoId}/turnos:
 *   get:
 *     summary: Obtener historial de turnos de un médico
 *     tags: [Médicos]
 *     parameters:
 *       - in: path
 *         name: medicoId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de turnos del médico
 *       404:
 *         description: Médico no encontrado
 */
router.get("/:medicoId/turnos", (req, res) =>
  medicoController.obtenerHistorialTurnos(req, res)
);

router.get("/:medicoId/disponibilidad",
  validarSchema(disponibilidadMedicoSchema, 'query'),
  (req, res) => medicoController.consultarDisponibilidad(req, res)
);

export default router;
