import mongoose from 'mongoose';
import pacienteSchema from '../../schemas/mongoose/paciente.schema.js';
import './usuario.model.js';
import './obraSocial.model.js';

const PacienteModel = mongoose.model('Paciente', pacienteSchema);

export default PacienteModel;