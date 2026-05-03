import { MedicoRepository } from '../repositories/medico.repository.js';
import { Medico } from '../models/medico.model.js';
import { DisponibilidadHoraria } from '../models/disponibilidadHoraria.model.js';
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat.js";

dayjs.extend(customParseFormat);

export class MedicoService {
    constructor({
        medicoRepository = MedicoRepository.instance()
    } = {}) {
        this.MedicoRepository = medicoRepository;
    }

    static instance() {
        this._instance ||= new MedicoService();
        return this._instance;
    }

    // ── CRUD Médicos ──────────────────────────────────────────────────────────

    async obtenerTodos() {
        return await this.MedicoRepository.findAll();
    }

    async obtenerPorId(id) {
        return await this.MedicoRepository.findById(id);
    }

    async crear(datos) {
        const {
            usuario,
            matricula,
            nombre,
            especialidades = [],
            practicas = [],
            sedes = [],
            disponibilidades = []
        } = datos;

        const medico = new Medico(null, usuario, matricula, nombre, especialidades, practicas, sedes, disponibilidades);
        return await this.MedicoRepository.save(medico);
    }

    async actualizar(id, datos) {
        const medico = await this.MedicoRepository.findById(id);

        const { usuario, matricula, nombre, especialidades, practicas, sedes } = datos;
        if (usuario !== undefined) medico.usuario = usuario;
        if (matricula !== undefined) medico.matricula = matricula;
        if (nombre !== undefined) medico.nombre = nombre;
        if (especialidades !== undefined) medico.especialidades = especialidades;
        if (practicas !== undefined) medico.practicas = practicas;
        if (sedes !== undefined) medico.sedes = sedes;

        return await this.MedicoRepository.save(medico);
    }

    async eliminar(id) {
        await this.MedicoRepository.findById(id);
        await this.MedicoRepository.deleteById(id);
    }

    // ── CRUD Disponibilidades ─────────────────────────────────────────────────

    async obtenerDisponibilidades(medicoId) {
        const medico = await this.MedicoRepository.findById(medicoId);
        return medico.disponibilidades;
    }

    async obtenerDisponibilidadPorId(medicoId, idDisponibilidad) {
        const medico = await this.MedicoRepository.findById(medicoId);

        const disponibilidad = medico.disponibilidades.find(d => d.id === idDisponibilidad);
        if (!disponibilidad) throw new Error('Disponibilidad no encontrada');

        return disponibilidad;
    }

    async crearDisponibilidad(medicoId, datos) {
        const medico = await this.MedicoRepository.findById(medicoId);

        const nueva = new DisponibilidadHoraria(datos.diaSemana, datos.horaInicio, datos.horaFin);

        const tieneConflicto = medico.disponibilidades.some(d => {
            const existente = new DisponibilidadHoraria(d.diaSemana, d.horaInicio, d.horaFin);
            return nueva.seSolapa(existente);
        });

        if (tieneConflicto) throw new Error("Horario ocupado para el médico en ese día y horario");

        const proximoId = medico.disponibilidades.length > 0
            ? Math.max(...medico.disponibilidades.map(d => d.id)) + 1
            : 1;

        const disponibilidadAGuardar = {
            id: proximoId,
            diaSemana: nueva.diaSemana,
            horaInicio: nueva.horaDesde.format("HH:mm"),
            horaFin: nueva.horaHasta.format("HH:mm")
        };

        medico.disponibilidades.push(disponibilidadAGuardar);
        await this.MedicoRepository.save(medico);

        return medico;
    }

    async editarDisponibilidad(medicoId, idDisponibilidad, nuevaDisponibilidad) {
        const medico = await this.MedicoRepository.findById(medicoId);

        const disponibilidadActual = medico.disponibilidades.find(d => d.id === idDisponibilidad);
        if (!disponibilidadActual) throw new Error('Disponibilidad no encontrada');

        const nueva = new DisponibilidadHoraria(
            nuevaDisponibilidad.diaSemana,
            nuevaDisponibilidad.horaInicio,
            nuevaDisponibilidad.horaFin
        );

        const existeConflicto = medico.disponibilidades
            .filter(d => d.id !== idDisponibilidad)
            .some(d => {
                const existente = new DisponibilidadHoraria(d.diaSemana, d.horaInicio, d.horaFin);
                return nueva.seSolapa(existente);
            });

        if (existeConflicto) throw new Error("Horario ocupado para el médico en ese día y horario");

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

        await this.MedicoRepository.save(medico);
        return medico;
    }

    async eliminarDisponibilidad(medicoId, idDisponibilidad) {
        const medico = await this.MedicoRepository.findById(medicoId);
        medico.eliminarDisponibilidad(idDisponibilidad);
        await this.MedicoRepository.save(medico);
    }
}
