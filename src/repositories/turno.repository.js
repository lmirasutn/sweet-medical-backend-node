import TurnoModel from "../models/mongoose/turno.model.js";
import { EstadoTurno } from "../enums/estadoTurno.enum.js";

export class TurnoRepository {

    async create(turno) {

        const nuevoTurno =
            new TurnoModel(turno);

        return await nuevoTurno.save();
    }

    async save(turno) {

        return await TurnoModel.findByIdAndUpdate(
            turno._id,
            turno,
            {
                returnDocument: 'after'
            }
        );
    }

    async findByMedicoAndFechaHora(
        medicoId,
        fechaHora
    ) {

        return await TurnoModel.findOne({

            medico:
                medicoId,

            fechaHora:
                new Date(fechaHora),

            estado: {
                $ne:
                    EstadoTurno.CANCELADO
            }
        });
    }

    async findByPaciente(pacienteId) {

        return await TurnoModel
            .find({
                paciente: pacienteId
            })
            .sort({
                fechaHora: -1
            });
    }

    async findByMedico(medicoId) {

        return await TurnoModel
            .find({
                medico: medicoId
            })
            .sort({
                fechaHora: -1
            });
    }

    async findById(id) {

        const turno =
            await TurnoModel
                .findById(id)
                .populate('medico')
                .populate('especialidad')
                .populate('practica')
                .populate('sede');

        if (!turno) {
            throw new Error(
                'Turno no encontrado'
            );
        }

        return turno;
    }

    async buscarTurnosDisponibles(filtros = {}) {

        const query = {
            estado:
                EstadoTurno.DISPONIBLE
        };

        if (filtros.medicoId) {
            query.medico =
                filtros.medicoId;
        }

        if (filtros.especialidadId) {
            query.especialidad =
                filtros.especialidadId;
        }

        if (filtros.practicaId) {
            query.practica =
                filtros.practicaId;
        }

        if (filtros.sedeId) {
            query.sede =
                filtros.sedeId;
        }

        if (
            filtros.fechaDesde
            ||
            filtros.fechaHasta
        ) {

            query.fechaHora = {};

            if (filtros.fechaDesde) {

                query.fechaHora.$gte =
                    filtros.fechaDesde;
            }

            if (filtros.fechaHasta) {

                query.fechaHora.$lte =
                    filtros.fechaHasta;
            }
        }

        const page =
            Number(filtros.page) || 1;

        const limit =
            Number(filtros.limit) || 10;

        const skip =
            (page - 1) * limit;

        const sortField =
            filtros.sortBy || 'fechaHora';

        const sortDirection =
            filtros.sortOrder === 'desc'
                ? -1
                : 1;

        const [turnos, total] =
            await Promise.all([

                TurnoModel.find(query)

                    .populate('medico')
                    .populate('especialidad')
                    .populate('practica')
                    .populate('sede')

                    .sort({
                        [sortField]:
                            sortDirection
                    })

                    .skip(skip)
                    .limit(limit),

                TurnoModel.countDocuments(query)
            ]);

        return {

            turnos,

            total,

            pagina:
                page,

            paginas:
                Math.ceil(total / limit)
        };
    }

    static instance() {

        this._instance ||= new this();

        return this._instance;
    }
}