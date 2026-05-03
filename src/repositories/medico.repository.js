import MedicoModel from "../models/mongoose/medico.model.js";

export class MedicoRepository {
   
    async findAll() {
        return await MedicoModel.find(); // traemos a todos los medicos
    }

    async save(medico) {
        if (!medico._id) { // si es nuevo, crea. si existe, actualiza.
            const nuevoMedico = new MedicoModel(medico);
            return await nuevoMedico.save();
        } else {
            return await MedicoModel.findByIdAndUpdate(medico._id, medico, { new: true });
        }
    }

   static instance() {
        this._instance ||= new this();
        return this._instance;
    }

    async findById(id) {
        const medico = await MedicoModel.findById(id);
        if (!medico) throw new Error('Médico no encontrado');
        return medico;
    }

    async deleteById(id) {
        return await MedicoModel.findByIdAndDelete(id);
    }

}