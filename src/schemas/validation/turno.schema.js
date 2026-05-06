import { z } from "zod";

export const turnoSchema = z.object({
  medicoId: z.string().min(1),
  pacienteId: z.string().min(1),
  fechaHora: z.string().min(1),
  sedeId: z.string().min(1),
  practicaId: z.string().min(1),
});
