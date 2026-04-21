import { MedicoRepository } from '../repositories/medico.repository.js';
import { Medico } from '../models/medico.model.js';
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat.js";

dayjs.extend(customParseFormat);
import { DisponibilidadHoraria } from '../models/disponibilidadHoraria.model.js';

export class MedicoService {
    constructor({
        medicoRepository = MedicoRepository.instance()
    } = {}) {
        this.MedicoRepository = medicoRepository;
    }

    obtenerTodos() {
        return this.MedicoRepository.findAll();
    }

    obtenerPorId(id) {
        const medico = this.MedicoRepository.findById(id);
        if (!medico) {
            throw new Error('Médico no encontrado');
        }
        return medico;
    }

    crear(datos) {
        const { usuario, matricula, nombre, especialidades = [], practicas = [], sedes = [], disponibilidades = [] } = datos;
        const medico = new Medico(
            null,
            usuario,
            matricula,
            nombre,
            especialidades,
            practicas,
            sedes,
            disponibilidades
        );
        return this.MedicoRepository.save(medico);
    }

    actualizar(id, datos) {
        const medico = this.MedicoRepository.findById(id);
        if (!medico) {
            throw new Error('Médico no encontrado');
        }

        const { usuario, matricula, nombre, especialidades, practicas, sedes, disponibilidades } = datos;
        if (usuario !== undefined) medico.usuario = usuario;
        if (matricula !== undefined) medico.matricula = matricula;
        if (nombre !== undefined) medico.nombre = nombre;
        if (especialidades !== undefined) medico.especialidades = especialidades;
        if (practicas !== undefined) medico.practicas = practicas;
        if (sedes !== undefined) medico.sedes = sedes;
        if (disponibilidades !== undefined) medico.disponibilidades = disponibilidades;

        return this.MedicoRepository.save(medico);
    }

    eliminar(id) {
        const medico = this.MedicoRepository.findById(id);
        if (!medico) {
            throw new Error('Médico no encontrado');
        }
        this.MedicoRepository.deleteById(id);
    }

    editarDisponibilidad(medicoId, idDisponibilidad, nuevaDisponibilidad) {
        const nueva = new DisponibilidadHoraria(
            nuevaDisponibilidad.diaSemana,
            nuevaDisponibilidad.horaInicio,
            nuevaDisponibilidad.horaFin
        );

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