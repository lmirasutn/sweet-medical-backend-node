export class Medico {

    constructor(id, usuario,matricula, nombre, especialidades, practicas, 
        sedes, disponibilidades) {
        this.id = id;
        this.usuario = usuario;
        this.matricula = matricula;
        this.nombre = nombre;
        this.especialidades = especialidades;
        this.practicas = practicas;
        this.sedes = sedes;
        this.disponibilidades = disponibilidades;
    }

    eliminarDisponibilidad (disponibilidad) {
        this.disponibilidades = this.disponibilidades.filter(d => d !== disponibilidad);
    }

    editarDisponibilidad(disponibilidadActual, nuevaDisponibilidad) {
  const existeConflicto = this.disponibilidades.some(f =>
    f.diaSemana === nuevaDisponibilidad.diaSemana &&
    f.horaInicio < nuevaDisponibilidad.horaFin &&
    f.horaFin > nuevaDisponibilidad.horaInicio
  );

  if (!existeConflicto) {
    this.eliminarDisponibilidad(disponibilidadActual);
    this.disponibilidades.push(nuevaDisponibilidad);
  }
}
}