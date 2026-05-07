/* 
El repository es la capa de acceso a datos que interactúa con mongo db a traves de mongoose.
Métodos principales:
- create(turno) → crea un nuevo turno en la BD
- findById(id) → busca un turno por su _id
- save(turno) → actualiza un turno existente
- findByMedicoAndFechaHora() → búsqueda específica
*/ 

import TurnoModel from "../models/mongoose/turno.model.js";
import { EstadoTurno } from "../enums/estadoTurno.enum.js";

export class TurnoRepository {

    async create(turno) {
        const nuevoTurno = new TurnoModel(turno);
        return await nuevoTurno.save();
    }

    async save(turno) { // Actualiza un turno existente por su _id
        return await TurnoModel.findByIdAndUpdate(turno._id, turno, { returnDocument: 'after' });
    }

    async findByMedicoAndFechaHora(medicoId, fechaHora) {
    // Busca un turno donde:
    // - El médico coincida
    // - La fecha/hora coincida
    // - El estado no sea CANCELADO
        return await TurnoModel.findOne({ // busca un documento que coincida con los criterios
            medico: medicoId,  // si 'medico' es ObjectId en el schema
            fechaHora: new Date(fechaHora), //  devuelve el documento despues de actualizar (no antes)
            estado: { $ne: EstadoTurno.CANCELADO }  // $ne operador de mongo que significa not equal (distinto de)
        });
    }

    async findByPaciente(pacienteId) {
        return await TurnoModel.find({ paciente: pacienteId }).sort({ fechaHora: -1 });
    }

    async findByMedico(medicoId) {
        return await TurnoModel.find({ medico: medicoId }).sort({ fechaHora: -1 });
    }

    static instance() {
        this._instance ||= new this();
        return this._instance;
    }

    async findById(id) {
        const turno = await TurnoModel.findById(id); // id es el _id de mongo
        if (!turno) throw new Error('Turno no encontrado');
        return turno;
    }


 async buscarTurnosDisponibles(filtros = {}) {

        const query = {
            estado: EstadoTurno.DISPONIBLE
        };

        // ======================
        // FILTROS
        // ======================

        if (filtros.medicoId) {
            query.medico = filtros.medicoId;
        }

        if (filtros.especialidadId) {
            query.especialidad = filtros.especialidadId;
        }

        if (filtros.practicaId) {
            query.practica = filtros.practicaId;
        }

        if (filtros.sedeId) {
            query.sede = filtros.sedeId;
        }

        // ======================
        // FECHAS
        // ======================

        if (filtros.fechaDesde || filtros.fechaHasta) {

            query.fechaHora = {};

            if (filtros.fechaDesde) {
                query.fechaHora.$gte =
                    new Date(filtros.fechaDesde);
            }

            if (filtros.fechaHasta) {
                query.fechaHora.$lte =
                    new Date(filtros.fechaHasta);
            }
        }

        // ======================
        // PAGINACION
        // ======================

        const page = Number(filtros.page) || 1;
        const limit = Number(filtros.limit) || 10;

        const skip = (page - 1) * limit;

        // ======================
        // SORT
        // ======================

        const sortField = filtros.sortBy || 'fechaHora';

        const sortDirection =
            filtros.sortOrder === 'desc'
                ? -1
                : 1;

        const sort = {
            [sortField]: sortDirection
        };

        // ======================
        // QUERY
        // ======================

        const [turnos, total] = await Promise.all([

            TurnoModel.find(query)

            .populate('medico')
            .populate('sede')
            .populate('practica')

            .sort({
                [sortField]: sortDirection
            })

            .skip(skip)
            .limit(limit),

            TurnoModel.countDocuments(query)
        ]);

        return {
            turnos,
            total,
            pagina: page,
            paginas: Math.ceil(total / limit)
        };
    }
}


