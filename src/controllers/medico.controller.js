import { application } from "express";
import { MedicoService } from "../services/medico.service.js";

export class MedicoController {

    constructor({
        medicoService = MedicoService.instance()
    } = {}) {
        this.MedicoService = medicoService;
    } 

    editarDisponibilidad(req, res) {
    
        const { medicoId } = req.params;
        const { disponibilidadActual, nuevaDisponibilidad } = req.body;
        try {
            this.MedicoService.editarDisponibilidad(medicoId, disponibilidadActual, nuevaDisponibilidad);
            res.status(200).json({ message: 'Disponibilidad editada correctamente' });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    eliminarDisponibilidad(req, res) {
        const { medicoId } = req.params;
        const { disponibilidad } = req.body;
        try {
            this.MedicoService.eliminarDisponibilidad(medicoId, disponibilidad);
            res.status(200).json({ message: 'Disponibilidad eliminada correctamente' });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }



}