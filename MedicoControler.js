import {
  medicoService,
  MedicoNotFoundError,
  MatriculaDuplicadaError,
} from "../services/medicoService.js";

function handleError(res, error) {
  if (error instanceof MedicoNotFoundError) {
    return res.status(404).json({ error: error.message });
  }
  if (error instanceof MatriculaDuplicadaError) {
    return res.status(409).json({ error: error.message });
  }
  console.error(error);
  return res.status(500).json({ error: "Error interno del servidor." });
}

export const medicoController = {
  getAll(req, res) {
    const medicos = medicoService.obtenerTodos();
    res.json(medicos);
  },

  getById(req, res) {
    try {
      const medico = medicoService.obtenerPorId(req.params.id);
      res.json(medico);
    } catch (error) {
      handleError(res, error);
    }
  },

  create(req, res) {
    try {
      const medico = medicoService.crear(req.body);
      res.status(201).json(medico);
    } catch (error) {
      handleError(res, error);
    }
  },

  update(req, res) {
    try {
      const medico = medicoService.actualizar(req.params.id, req.body);
      res.json(medico);
    } catch (error) {
      handleError(res, error);
    }
  },

  delete(req, res) {
    try {
      medicoService.eliminar(req.params.id);
      res.status(204).send();
    } catch (error) {
      handleError(res, error);
    }
  },
};