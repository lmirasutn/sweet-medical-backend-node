import { MedicoRepository } from '../repositories/medico.repository.js';

export class MedicoService {

  constructor({
    medicoRepository = MedicoRepository.instance()
  } = {}) {
    this.MedicoRepository = medicoRepository;
  }

  editarDisponibilidad(medicoId, disponibilidadActual, nuevaDisponibilidad) {
    const medico = this.MedicoRepository.findById(medicoId);

    if (!medico) {
      throw new Error('Médico no encontrado');
    }

    const existeConflicto = medico.disponibilidades
      .filter(f => f !== disponibilidadActual)
      .some(f =>
        f.diaSemana === nuevaDisponibilidad.diaSemana &&
        f.horaInicio < nuevaDisponibilidad.horaFin &&
        f.horaFin > nuevaDisponibilidad.horaInicio
      );

    if (existeConflicto) {
      throw new Error("Conflicto de disponibilidad");
    }

    medico.eliminarDisponibilidad(disponibilidadActual);
    medico.disponibilidades.push(nuevaDisponibilidad);

    this.MedicoRepository.save(medico);
  }

  eliminarDisponibilidad(medicoId, disponibilidad) {
    const medico = this.MedicoRepository.findById(medicoId);

    if (!medico) {
      throw new Error('Médico no encontrado');
    }

    medico.eliminarDisponibilidad(disponibilidad);
    this.MedicoRepository.save(medico);
  }

  static instance() {
    this._instance ||= new MedicoService();
    return this._instance;
  }
}