import { z } from 'zod';

export const buscarTurnosSchema = z.object({

    medicoId: z.string().optional(),

    especialidadId: z.string().optional(),

    practicaId: z.string().optional(),

    sedeId: z.string().optional(),

    fechaDesde: z
        .string()
        .date()
        .optional(),

    fechaHasta: z
        .string()
        .date()
        .optional(),

    page: z.coerce
        .number()
        .int()
        .positive()
        .default(1),

    limit: z.coerce
        .number()
        .int()
        .min(1)
        .max(100)
        .default(10),

    sortBy: z.enum([
        'fechaHora',
        'costo'
    ]).default('fechaHora'),

    sortOrder: z.enum([
        'asc',
        'desc'
    ]).default('asc')

}).refine(data => {

    if (!data.fechaDesde || !data.fechaHasta) {
        return true;
    }

    return (
        new Date(data.fechaDesde)
        <=
        new Date(data.fechaHasta)
    );

}, {
    message: 'fechaDesde debe ser menor o igual a fechaHasta',
    path: ['fechaDesde']
});