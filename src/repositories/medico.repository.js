import MedicoModel from "../models/mongoose/medico.model.js";

export class MedicoRepository {
   
    async findAll() {
        return await MedicoModel.find().populate('usuario', '-password');
    }

    async save(medico) {
        if (!medico._id) {
            const nuevoMedico = new MedicoModel(medico);
            return await (await nuevoMedico.save()).populate('usuario', '-password'); // el -password le dice a mongoose que traiga todos los campos del usuario excepto la password
        } else {
            return await MedicoModel.findByIdAndUpdate(medico._id, medico, { returnDocument: 'after' }).populate('usuario', '-password');
        }
    }

    static instance() {
        this._instance ||= new this();
        return this._instance;
    }

    async findById(id) {
        const medico = await MedicoModel.findById(id).populate('usuario', '-password');
        if (!medico) throw new Error('Médico no encontrado');
        return medico;
    }

    async findByMatricula(matricula) {
        return await MedicoModel.findOne({ matricula });
    }

    async deleteById(id) {
        return await MedicoModel.findByIdAndDelete(id);
    }

}