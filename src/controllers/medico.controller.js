import { application } from "express";
import { MedicoService } from "../services/medico.service.js";

export class MedicoController {

    constructor({
        medicoService = MedicoService.instance()
    } = {}) {
        this.MedicoService = medicoService;
    } 

    editarDisponibilidad(req, res) {
        
        
        const { medicoId, disponibilidadId} = req.params;
        const {nuevaDisponibilidad } = req.body;
  try {
   const medicoActualizado = this.MedicoService.editarDisponibilidad(
      Number(medicoId),
      Number(disponibilidadId),
      nuevaDisponibilidad
    );
            res.status(200).json({medico: medicoActualizado});
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    eliminarDisponibilidad(req, res) {
        const { medicoId, disponibilidadId } = req.params;
        try {
            this.MedicoService.eliminarDisponibilidad(medicoId, Number(disponibilidadId));
            res.status(200).json({ message: 'Disponibilidad eliminada correctamente' });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }



}