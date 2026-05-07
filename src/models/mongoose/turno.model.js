import mongoose from 'mongoose';
import turnoSchema from '../../schemas/mongoose/turno.schema.js';
import './medico.model.js';
import './paciente.model.js';
import './sede.model.js';
import './practica.model.js';

const TurnoModel = mongoose.model('Turno', turnoSchema);

export default TurnoModel;