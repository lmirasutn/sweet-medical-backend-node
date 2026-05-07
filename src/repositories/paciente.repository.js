import PacienteModel from "../models/mongoose/paciente.model.js"

export class PacienteRepository {
    async findAll() {
        return await PacienteModel.find()
            .populate('usuario', '-password')
            .populate('obraSocial');
    }

    async save(paciente) {
        if(!paciente._id) {
            const nuevoPaciente = new PacienteModel(paciente);
            const saved = await nuevoPaciente.save();
            return await saved.populate([{ path: 'usuario', select: '-password' }, { path: 'obraSocial' }]);
        } else {
            return await PacienteModel.findByIdAndUpdate(paciente._id, paciente, { returnDocument: 'after' })
                .populate('usuario', '-password')
                .populate('obraSocial');
        }
    }

    static instance() {
        this._instance ||= new this();
        return this._instance;
    }
async findById(id) {
    const pacienteTest = await PacienteModel.findById("69fb5f206bc22449e63938e8");

    console.log("Paciente encontrado:", pacienteTest);

    const paciente = await PacienteModel.findById(id)
        .populate('usuario', '-password')
        .populate('obraSocial');

    if (!paciente) {
        throw new Error('Paciente no encontrado');
    }

    return paciente;
}

    async findByDni(dni) {
        return await PacienteModel.findOne({ dni });
    }

    async deleteById(id) {
        return await PacienteModel.findByIdAndDelete(id);
    }
}
