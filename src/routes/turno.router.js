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
router.delete("/:id", (req, res) => turnoController.bajaTurno(req, res));

export default router;
