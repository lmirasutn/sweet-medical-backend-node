import { MedicoRepository } from '../repositories/medico.repository.js';
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat.js";

dayjs.extend(customParseFormat);
import { DisponibilidadHoraria } from '../models/disponibilidadHoraria.model.js';

export class MedicoService {
constructor({
  medicoRepository = MedicoRepository.instance()
} = {}) {
  this.MedicoRepository = medicoRepository;
  console.log("LLegue a service de medicos");
}


obtenerDisponibilidades(medicoId) {
    const medico = this.MedicoRepository.findById(medicoId);
    return medico.disponibilidades;
}

obtenerDisponibilidadPorId(medicoId, idDisponibilidad) {
    return this.MedicoRepository.findDisponibilidadById(medicoId, idDisponibilidad);
}

crearDisponibilidad(medicoId, datos) {
    const medico = this.MedicoRepository.findById(medicoId);

    // Usamos el modelo para validar formato y lógica horaria
    const nueva = new DisponibilidadHoraria(
      datos.diaSemana, 
      datos.horaInicio, 
      datos.horaFin
    );

    //  Validamos que no haya conflicto con las existentes
    const tieneConflicto = medico.disponibilidades.some(d => {
        const existente = new DisponibilidadHoraria(d.diaSemana, d.horaInicio, d.horaFin);
        // seSolapa devuelve un boolean indicando si hay solapamiento entre el nuevo horario y el existente
        return nueva.seSolapa(existente);
    });

    if (tieneConflicto) throw new Error("Horario ocupado para el médico en ese día y horario");

    const disponibilidadAGuardar = {
        diaSemana: nueva.diaSemana,
        horaInicio: nueva.horaDesde.format("HH:mm"),
        horaFin: nueva.horaHasta.format("HH:mm")
    };

    this.MedicoRepository.addDisponibilidad(medico, disponibilidadAGuardar);

    return medico;
}




editarDisponibilidad(medicoId, idDisponibilidad, nuevaDisponibilidad) {

  const nueva = new DisponibilidadHoraria(
    nuevaDisponibilidad.diaSemana,
    nuevaDisponibilidad.horaInicio,
    nuevaDisponibilidad.horaFin
  );

  const medico = this.MedicoRepository.findById(medicoId);
  this.MedicoRepository.findDisponibilidadById(medicoId, idDisponibilidad);

  const existeConflicto = medico.disponibilidades
    .filter(d => d.id !== idDisponibilidad)
    .some(d => {
      const existente = new DisponibilidadHoraria(
        d.diaSemana,
        d.horaInicio,
        d.horaFin
      );

      return nueva.seSolapa(existente);
    });

  if (existeConflicto) {
    throw new Error("Horario ocupado para el médico en ese día y horario");
    }

  medico.disponibilidades = medico.disponibilidades.map(d => {
    if (d.id === idDisponibilidad) {
      return {
        id: d.id,
        diaSemana: nueva.diaSemana,
        horaInicio: nueva.horaDesde.format("HH:mm"),
        horaFin: nueva.horaHasta.format("HH:mm")
      };
    }
    return d;
  });

  this.MedicoRepository.save(medico);

  return medico;
}

eliminarDisponibilidad(medicoId, idDisponibilidad) {
  const medico = this.MedicoRepository.findById(medicoId);
  medico.eliminarDisponibilidad(idDisponibilidad);

  this.MedicoRepository.save(medico);
}

  static instance() {
    this._instance ||= new MedicoService();
    return this._instance;
  }
}