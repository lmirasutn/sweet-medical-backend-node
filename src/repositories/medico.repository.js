import { Medico } from "../models/Medico.js";

export class MedicoRepository {
    constructor() {
        this.nextId = 1;
        this.medicos = [];
    }

    findById(id) {
        return this.medicos.find(m => m.id === Number(id));
    }

    save(medico) {
        if (!medico.id) {
            medico.id = this.nextId++;
            this.medicos.push(medico);
        } else {
            const index = this.medicos.findIndex(m => m.id === medico.id);
            if (index !== -1) {
                this.medicos[index] = medico;
            }
        }
        return medico;
    }

    static instance() {
        this._instance ||= new MedicoRepository();
        return this._instance;
    }
}