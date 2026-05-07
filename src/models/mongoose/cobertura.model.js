import mongoose from 'mongoose';
import coberturaSchema from '../../schemas/mongoose/cobertura.schema.js';

const CoberturaModel = mongoose.model('Cobertura', coberturaSchema);
export default CoberturaModel;
