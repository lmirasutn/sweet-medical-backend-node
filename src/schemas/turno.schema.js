import { z } from "zod";

export const turnoSchema = z.object({
  medicoId: z.number().int().positive(),
  paciente: z.number().int().positive(),
  fechaHora: z.string().min(1),
  sede: z.string().min(1),
  practica: z.string().min(1),
});
