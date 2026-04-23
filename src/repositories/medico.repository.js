import { Medico } from "../models/medico.model.js";

export class MedicoRepository {
    constructor() {
        this.nextId = 1;
        this.medicos = [];
        this.initializeMedicoMock();
    }

initializeMedicoMock() {
    const disponibilidadMock = {
        id: 1,
        diaSemana: "LUNES",
        horaInicio: "08:00",
        horaFin: "12:00"
    };
    const disponibilidadMock2 = {
        id: 2,
        diaSemana: "MARTES",
        horaInicio: "10:00",
        horaFin: "15:00"
    };
    const medicoMock = new Medico(
        1,
        "user1",
        "123",
        "Juan",
        [],
        [],
        [],
        [disponibilidadMock, disponibilidadMock2]
    );

    this.medicos.push(medicoMock);

    if (this.nextId <= 1) {
        this.nextId = 2;
    }

    return medicoMock;
}

    addDisponibilidad(medico, disponibilidad) {
        const proximoId = medico.disponibilidades.length > 0
            ? Math.max(...medico.disponibilidades.map(d => d.id)) + 1
            : 1;
        const disponibilidadConId = { id: proximoId, ...disponibilidad };
        medico.disponibilidades.push(disponibilidadConId);
        this.save(medico);
        return disponibilidadConId;
    }

    save(medico) {
        if (!medico.id) {
            medico.id = this.nextId++;
            this.medicos.push(medico);
        } else {
            const index = this.medicos.findIndex(m => m.id === medico.id);
            if (index !== -1) {
                this.medicos[index] = medico;
            }
        }
        return medico;
    }

   static instance() {
        this._instance ||= new this();
        return this._instance;
    }

findById(id) {
    const medico = this.medicos.find(m => m.id === Number(id));
    if (!medico) throw new Error('Médico no encontrado');
    return medico;
}

findDisponibilidadById(medicoId, disponibilidadId) {
    const medico = this.findById(medicoId);
    const disponibilidad = medico.disponibilidades.find(d => d.id === disponibilidadId);
    if (!disponibilidad) throw new Error('Disponibilidad no encontrada');
    return disponibilidad;
}

}