import { z } from 'zod';

export const disponibilidadMedicoSchema = z.object({
    tipoServicio: z.enum(['especialidad', 'practica']),
    servicioId: z.string().min(1),
    fechaDesde: z.coerce.date().optional(),
    fechaHasta: z.coerce.date().optional(),
    page: z.coerce.number().int().positive().optional(),
    limit: z.coerce.number().int().positive().optional(),
});
