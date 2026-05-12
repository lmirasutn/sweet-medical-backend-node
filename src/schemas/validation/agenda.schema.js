import { z } from 'zod';
import { DiaSemana } from '../../enums/diaSemana.enum.js';

export const agendaSchema = z.object({
    tipoServicio: z.enum(['especialidad', 'practica']),
    servicioId: z.string().min(1, 'servicioId es requerido'),
    disponibilidad: z.object({
        diaSemana: z.enum(Object.values(DiaSemana)),
        horaInicio: z.string().regex(/^\d{2}:\d{2}$/, 'Formato de hora inválido, use HH:mm'),
        horaFin: z.string().regex(/^\d{2}:\d{2}$/, 'Formato de hora inválido, use HH:mm'),
        fechaFin: z.string()
            .datetime({ message: 'Formato de fecha inválido, use el formato: 2026-12-31T00:00:00.000Z' })
            .refine(f => new Date(f) > new Date(), { message: 'La fecha de fin debe ser futura' }),
    }),
});
