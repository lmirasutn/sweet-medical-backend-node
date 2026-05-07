import CoberturaModel from '../models/mongoose/cobertura.model.js';

export class CoberturaRepository {
    
    async findByObraSocialAndPlan(obraSocial, plan) {
        return await CoberturaModel.findOne({ 
            obraSocial, 
            plan 
        });
    }

    async findAll() {
        return await CoberturaModel.find();
    }

    async save(cobertura) {
        const coberturaDoc = new CoberturaModel(cobertura);
        return await coberturaDoc.save();
    }

    async findById(id) {
        const cobertura = await CoberturaModel.findById(id);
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
