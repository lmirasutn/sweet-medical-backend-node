import express from "express";
import { TurnoController } from "../controllers/turno.controller.js";
import { Turno } from "../models/turno.model.js";
import { validarCampos } from "../middlewares/validarCampos.middleware.js";

const router = express.Router();
const turnoController = new TurnoController();

router.post("/",
  validarCampos(Turno.camposRequeridos),
  (req, res) => turnoController.altaTurno(req, res)
);
router.delete("/:id", (req, res) => turnoController.bajaTurno(req, res));

export default router;