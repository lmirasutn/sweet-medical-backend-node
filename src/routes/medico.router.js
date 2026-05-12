import express from "express";
import { MedicoController } from "../controllers/medico.controller.js";
import { validarSchema } from "../middlewares/validarCampos.middleware.js";
import { agendaSchema } from "../schemas/validation/agenda.schema.js";
import { disponibilidadMedicoSchema } from "../schemas/validation/disponibilidadMedico.schema.js";

const router = express.Router();
const medicoController = new MedicoController();

// ── CRUD Médicos ──────────────────────────────────────────────────────────────

router.get("/", (req, res) =>
    medicoController.obtenerTodos(req, res)
);

router.get("/:medicoId", (req, res) =>
    medicoController.obtenerPorId(req, res)
);

router.post("/", (req, res) =>
    medicoController.crear(req, res)
);

router.patch("/:medicoId", (req, res) =>
    medicoController.actualizar(req, res)
);

router.delete("/:medicoId", (req, res) =>
    medicoController.eliminar(req, res)
);

// ── Agenda ────────────────────────────────────────────────────────────────────

router.post("/:medicoId/agenda",
  validarSchema(agendaSchema),
  (req, res) => medicoController.crearAgenda(req, res)
);

// ── Gestión de Servicios ──────────────────────────────────────────────────────

router.post("/:medicoId/especialidades", (req, res) =>
  medicoController.agregarEspecialidad(req, res)
);

router.delete("/:medicoId/especialidades/:especialidadId", (req, res) =>
  medicoController.eliminarEspecialidad(req, res)
);

router.post("/:medicoId/practicas", (req, res) =>
  medicoController.agregarPractica(req, res)
);

router.delete("/:medicoId/practicas/:practicaId", (req, res) =>
  medicoController.eliminarPractica(req, res)
);

router.post("/:medicoId/sedes", (req, res) =>
  medicoController.agregarSede(req, res)
);

router.delete("/:medicoId/sedes/:sedeId", (req, res) =>
  medicoController.eliminarSede(req, res)
);

router.get("/:medicoId/turnos", (req, res) =>
  medicoController.obtenerHistorialTurnos(req, res)
);

router.get("/:medicoId/disponibilidad",
  validarSchema(disponibilidadMedicoSchema, 'query'),
  (req, res) => medicoController.consultarDisponibilidad(req, res)
);

export default router;
