import mongoose from 'mongoose';
import obraSocialSchema from '../../schemas/mongoose/obraSocial.schema.js';
import './especialidad.model.js';
import './practica.model.js';

const ObraSocialModel = mongoose.model('ObraSocial', obraSocialSchema);

export default ObraSocialModel;
