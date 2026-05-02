import { MedicoService } from "../services/medico.service.js";

export class MedicoController {

    constructor({
        medicoService = MedicoService.instance()
    } = {}) {
        this.MedicoService = medicoService;
    }

    // ── CRUD Médicos ──────────────────────────────────────────────────────────

    obtenerTodos(req, res) {
        const medicos = this.MedicoService.obtenerTodos();
        res.status(200).json(medicos);
    }

    obtenerPorId(req, res) {
        const { medicoId } = req.params;
        try {
            const medico = this.MedicoService.obtenerPorId(medicoId);
            res.status(200).json(medico);
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }

    crear(req, res) {
        try {
            const medico = this.MedicoService.crear(req.body);
            res.status(201).json(medico);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    actualizar(req, res) {
        const { medicoId } = req.params;
        try {
            const medico = this.MedicoService.actualizar(medicoId, req.body);
            res.status(200).json(medico);
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }

    eliminar(req, res) {
        const { medicoId } = req.params;
        try {
            this.MedicoService.eliminar(medicoId);
            res.status(200).json({ message: "Médico eliminado correctamente" });
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }

    // ── CRUD Disponibilidades ─────────────────────────────────────────────────

    obtenerDisponibilidades(req, res) {
        const { medicoId } = req.params;
        try {
            const disponibilidades = this.MedicoService.obtenerDisponibilidades(Number(medicoId));
            res.status(200).json(disponibilidades);
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }

    obtenerDisponibilidadPorId(req, res) {
        const { medicoId, disponibilidadId } = req.params;
        try {
            const disponibilidad = this.MedicoService.obtenerDisponibilidadPorId(
                Number(medicoId),
                Number(disponibilidadId)
            );
            res.status(200).json(disponibilidad);
        } catch (error) {
            res.status(error.message.includes('no encontrad') ? 404 : 400).json({ error: error.message });
        }
    }

    crearDisponibilidad(req, res) {
        const { medicoId } = req.params;
        const { nuevaDisponibilidad } = req.body;
        try {
            const medicoActualizado = this.MedicoService.crearDisponibilidad(Number(medicoId), nuevaDisponibilidad);
            res.status(201).json({ medico: medicoActualizado });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    editarDisponibilidad(req, res) {
        const { medicoId, disponibilidadId } = req.params;
        const { nuevaDisponibilidad } = req.body;
        try {
            const medicoActualizado = this.MedicoService.editarDisponibilidad(
                Number(medicoId),
                Number(disponibilidadId),
                nuevaDisponibilidad
            );
            res.status(200).json({ medico: medicoActualizado });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    eliminarDisponibilidad(req, res) {
        const { medicoId, disponibilidadId } = req.params;
        try {
            this.MedicoService.eliminarDisponibilidad(Number(medicoId), Number(disponibilidadId));
            res.status(200).json({ message: 'Disponibilidad eliminada correctamente' });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}
