import PacienteModel from "../models/mongoose/paciente.model.js"

export class PacienteRepository {
    async findAll() {
        return await PacienteModel.find(); //traemos a todos los pacientes
    }

    async save(paciente) {
        if(!paciente._id) { //si es nuevo, crea. si existe, actualiza
            const nuevoPaciente = new PacienteModel(paciente);
            return await nuevoPaciente.save();
        } else {
            return await PacienteModel.findByIdAndUpdate(paciente._id, paciente, { returnDocument: 'after' });
        }
    }

    static instance() {
        this._instance ||= new this();
        return this._instance;
    }

    async findById(id) {
        const paciente = await PacienteModel.findById(id);
        if (!paciente) throw new Error('Paciente no encontrado');
        return paciente;
    }

    async deleteById(id) {
        return await PacienteModel.findByIdAndDelete(id);
    }
}