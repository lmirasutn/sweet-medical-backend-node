import CoberturaModel from '../models/mongoose/cobertura.model.js';

export class CoberturaRepository {
    
    async findByObraSocialAndPlan(obraSocial, plan) {
        return await CoberturaModel.findOne({ 
            obraSocial, 
            plan 
        })
            .populate('practicas.practica')
            .populate('especialidades.especialidad');
    }

    async findAll() {
        return await CoberturaModel.find()
            .populate('practicas.practica')
            .populate('especialidades.especialidad');
    }

    async save(cobertura) {
        const coberturaDoc = new CoberturaModel(cobertura);
        const saved = await coberturaDoc.save();
        return await saved.populate([
            { path: 'practicas.practica' },
            { path: 'especialidades.especialidad' }
        ]);
    }

    async findById(id) {
        const cobertura = await CoberturaModel.findById(id)
            .populate('practicas.practica')
            .populate('especialidades.especialidad');
        if (!cobertura) throw new Error('Cobertura no encontrada');
        return cobertura;
    }

    async deleteById(id) {
        await CoberturaModel.findByIdAndDelete(id);
    }

    static instance() {
        this._instance ||= new this();
        return this._instance;
    }
}
