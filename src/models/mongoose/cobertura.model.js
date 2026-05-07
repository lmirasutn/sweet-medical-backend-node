import mongoose from 'mongoose';
import coberturaSchema from '../../schemas/mongoose/cobertura.schema.js';
import './practica.model.js';
import './especialidad.model.js';

const CoberturaModel = mongoose.model('Cobertura', coberturaSchema);
export default CoberturaModel;
