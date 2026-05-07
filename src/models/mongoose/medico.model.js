import mongoose from 'mongoose';
import medicoSchema from '../../schemas/mongoose/medico.schema.js';
import './usuario.model.js';
import './especialidad.model.js';
import './practica.model.js';

const MedicoModel = mongoose.model('Medico', medicoSchema);

export default MedicoModel;