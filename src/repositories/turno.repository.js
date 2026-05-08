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

    async findByPaciente(pacienteId, medicoId = null) {
        const filtro = { paciente: pacienteId };
        if (medicoId) filtro.medico = medicoId;
        return await TurnoModel.find(filtro).sort({ fechaHora: -1 });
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
}

