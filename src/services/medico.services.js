import MedicoRepository from '../repositories/medico.repository';
export class MedicoService {

  constructor({
    medicoRepository = MedicoRepository.instance() 
  } = {}) {
    this.MedicoRepository = medicoRepository;
  }

// EDITAR DISP
    editarDisponibilidad(medicoId, disponibilidadActual, nuevaDisponibilidad) {
        medico = this.MedicoRepository.findById(medicoId);
        if (!medico) {
            throw new Error('Médico no encontrado');
        }

const existeConflicto = medico.disponibilidades
  .filter(f => f !== disponibilidadActual) // la excluyo porque no me importa el conflicto si la voy a cambiar
  .some(f =>
    f.diaSemana === nuevaDisponibilidad.diaSemana &&
    f.horaInicio < nuevaDisponibilidad.horaFin &&
    f.horaFin > nuevaDisponibilidad.horaInicio
  );

  if (!existeConflicto) {
    medico.eliminarDisponibilidad(disponibilidadActual);
    medico.disponibilidades.push(nuevaDisponibilidad);
  }

  this.MedicoRepository.save(medico);
}
// --------------------------------


// DELETE DISPONIBILIDAD
    eliminarDisponibilidad(medicoId, disponibilidad) {
        medico = this.MedicoRepository.findById(medicoId);
        if (!medico) {
            throw new Error('Médico no encontrado');
        }
        medico.eliminarDisponibilidad(disponibilidad);
        this.MedicoRepository.save(medico);
    }

}