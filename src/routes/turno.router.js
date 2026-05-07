import express from "express";
import { TurnoController } from "../controllers/turno.controller.js";
import { validarSchema } from "../middlewares/validarCampos.middleware.js";
import { turnoSchema } from "../schemas/validation/turno.schema.js";

const router = express.Router();
const turnoController = new TurnoController();

router.post("/",
  validarSchema(turnoSchema),
  (req, res) => turnoController.altaTurno(req, res)
);
router.delete("/:turnoId/paciente", (req, res) => turnoController.cancelarPorPaciente(req, res));
router.delete("/:turnoId/medico", (req, res) => turnoController.cancelarPorMedico(req, res));
router.get("/buscar/:pacienteId", (req, res) => turnoController.buscarTurnosConCobertura(req, res));
export default router;
