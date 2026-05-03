import { MedicoService } from "../services/medico.service.js";

export class MedicoController {

    constructor({
        medicoService = MedicoService.instance()
    } = {}) {
        this.MedicoService = medicoService;
    }

    // ── CRUD Médicos ──────────────────────────────────────────────────────────

    async obtenerTodos(req, res) {
        try {
            const medicos = await this.MedicoService.obtenerTodos();
            res.status(200).json(medicos);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async obtenerPorId(req, res) {
        const { medicoId } = req.params;
        try {
            const medico = await this.MedicoService.obtenerPorId(medicoId);
            res.status(200).json(medico);
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }

    async crear(req, res) {
        try {
            const medico = await this.MedicoService.crear(req.body);
            res.status(201).json(medico);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async actualizar(req, res) {
        const { medicoId } = req.params;
        try {
            const medico = await this.MedicoService.actualizar(medicoId, req.body);
            res.status(200).json(medico);
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }

    async eliminar(req, res) {
        const { medicoId } = req.params;
        try {
            await this.MedicoService.eliminar(medicoId);
            res.status(200).json({ message: "Médico eliminado correctamente" });
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }

    // ── CRUD Disponibilidades ─────────────────────────────────────────────────

    async obtenerDisponibilidades(req, res) {
        const { medicoId } = req.params;
        try {
            const disponibilidades = await this.MedicoService.obtenerDisponibilidades(medicoId);
            res.status(200).json(disponibilidades);
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }

    async obtenerDisponibilidadPorId(req, res) {
        const { medicoId, disponibilidadId } = req.params;
        try {
            const disponibilidad = await this.MedicoService.obtenerDisponibilidadPorId(
                medicoId,
                Number(disponibilidadId)
            );
            res.status(200).json(disponibilidad);
        } catch (error) {
            res.status(error.message.includes('no encontrad') ? 404 : 400).json({ error: error.message });
        }
    }

    async crearDisponibilidad(req, res) {
        const { medicoId } = req.params;
        const { nuevaDisponibilidad } = req.body;
        try {
            const medicoActualizado = await this.MedicoService.crearDisponibilidad(medicoId, nuevaDisponibilidad);
            res.status(201).json({ medico: medicoActualizado });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async editarDisponibilidad(req, res) {
        const { medicoId, disponibilidadId } = req.params;
        const { nuevaDisponibilidad } = req.body;
        try {
            const medicoActualizado = await this.MedicoService.editarDisponibilidad(
                medicoId,
                Number(disponibilidadId),
                nuevaDisponibilidad
            );
            res.status(200).json({ medico: medicoActualizado });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async eliminarDisponibilidad(req, res) {
        const { medicoId, disponibilidadId } = req.params;
        try {
            await this.MedicoService.eliminarDisponibilidad(medicoId, Number(disponibilidadId));
            res.status(200).json({ message: 'Disponibilidad eliminada correctamente' });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}
