import { MedicoRepository } from '../repositories/medico.repository.js';

export class MedicoService {
constructor({
  medicoRepository = MedicoRepository.instance()
} = {}) {
  this.MedicoRepository = medicoRepository;
  console.log("LLegue a service de medicos");
}

editarDisponibilidad(medicoId, idDisponibilidad, nuevaDisponibilidad) {
  console.log("LLegue a editar disponibilidad en service de medicos");
  const medico = this.MedicoRepository.findById(medicoId);

  if (!medico) {
    throw new Error('Médico no encontrado');
  }

  const disponibilidadActual = medico.disponibilidades.find(
    d => d.id === idDisponibilidad
  );

  if (!disponibilidadActual) {
    throw new Error('Disponibilidad no encontrada');
  }

  const existeConflicto = medico.disponibilidades
    .filter(f => f.id !== idDisponibilidad) 
    .some(f =>
      f.diaSemana === nuevaDisponibilidad.diaSemana &&
      f.horaInicio < nuevaDisponibilidad.horaFin &&
      f.horaFin > nuevaDisponibilidad.horaInicio
    );

  if (existeConflicto) {
    throw new Error("Conflicto de disponibilidad");
  }

medico.disponibilidades = medico.disponibilidades.map(d => {
  if (d.id === idDisponibilidad) {
    return {
      id: d.id, 
      diaSemana: nuevaDisponibilidad.diaSemana,
      horaInicio: nuevaDisponibilidad.horaInicio,
      horaFin: nuevaDisponibilidad.horaFin
    };
  }
  return d;
});
  this.MedicoRepository.save(medico);

  return medico;
}

eliminarDisponibilidad(medicoId, idDisponibilidad) {
  const medico = this.MedicoRepository.findById(medicoId);

  if (!medico) {
    throw new Error('Médico no encontrado');
  }

  medico.eliminarDisponibilidad(idDisponibilidad);

  this.MedicoRepository.save(medico);
}

  static instance() {
    this._instance ||= new MedicoService();
    return this._instance;
  }
}