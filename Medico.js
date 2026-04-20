// Enums
export const DiaSemana = Object.freeze({
  LUNES: "LUNES",
  MARTES: "MARTES",
  MIERCOLES: "MIERCOLES",
  JUEVES: "JUEVES",
  VIERNES: "VIERNES",
  SABADO: "SABADO",
  DOMINGO: "DOMINGO",
});

/**
 * Crea un objeto DisponibilidadHoraria.
 * @param {string} diaSemana - Uno de DiaSemana
 * @param {string} horaDesde - "HH:MM"
 * @param {string} horaHasta - "HH:MM"
 */
export function crearDisponibilidad(diaSemana, horaDesde, horaHasta) {
  return { diaSemana, horaDesde, horaHasta };
}

/**
 * Crea un objeto Sede.
 * @param {string} id
 * @param {string} nombre
 * @param {string} direccion
 */
export function crearSede(id, nombre, direccion) {
  return { id, nombre, direccion };
}

/**
 * Crea un objeto Medico.
 */
export function crearMedico({
  id,
  nombre,
  dni,
  matricula,
  especialidades = [],
  practicas = [],
  sedes = [],
  disponibilidades = [],
}) {
  return {
    id,
    nombre,
    dni,
    matricula,
    especialidades,
    practicas,
    sedes,
    disponibilidades,
  };
}