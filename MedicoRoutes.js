import { Router } from "express";
import { z } from "zod";
import { medicoController } from "../controllers/medicoController.js";

const router = Router();

// ─── Schemas de validación ────────────────────────────────────────────────────

const DisponibilidadSchema = z.object({
  diaSemana: z.enum([
    "LUNES", "MARTES", "MIERCOLES", "JUEVES",
    "VIERNES", "SABADO", "DOMINGO",
  ]),
  horaDesde: z.string().regex(/^\d{2}:\d{2}$/, "Formato HH:MM requerido"),
  horaHasta: z.string().regex(/^\d{2}:\d{2}$/, "Formato HH:MM requerido"),
});

const SedeSchema = z.object({
  id: z.string().min(1),
  nombre: z.string().min(1),
  direccion: z.string().min(1),
});

const MedicoCreateSchema = z.object({
  nombre: z.string().min(1, "El nombre es requerido"),
  dni: z.string().min(7, "DNI inválido"),
  matricula: z.string().min(1, "La matrícula es requerida"),
  especialidades: z.array(z.string()).optional().default([]),
  practicas: z.array(z.string()).optional().default([]),
  sedes: z.array(SedeSchema).optional().default([]),
  disponibilidades: z.array(DisponibilidadSchema).optional().default([]),
});

const MedicoUpdateSchema = MedicoCreateSchema.partial(); // todos los campos opcionales en PATCH

// ─── Middleware de validación ────────────────────────────────────────────────

function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        error: "Datos inválidos",
        detalles: result.error.flatten().fieldErrors,
      });
    }
    req.body = result.data; // body ya parseado y con defaults
    next();
  };
}

// ─── Rutas ───────────────────────────────────────────────────────────────────

router.get("/",           medicoController.getAll);
router.get("/:id",        medicoController.getById);
router.post("/",          validate(MedicoCreateSchema), medicoController.create);
router.put("/:id",        validate(MedicoCreateSchema), medicoController.update);
router.patch("/:id",      validate(MedicoUpdateSchema), medicoController.update);
router.delete("/:id",     medicoController.delete);

export default router;