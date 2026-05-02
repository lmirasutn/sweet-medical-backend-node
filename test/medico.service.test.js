import { MedicoService } from "../src/services/medico.service.js";
import { describe, expect, test, beforeEach, jest } from '@jest/globals';
import { Medico } from "../src/models/medico.model.js";

describe("Medico Service", () => {
    let medicoService;

    beforeEach(() => {
        medicoService = new MedicoService();
    });

    // ── obtenerDisponibilidades ───────────────────────────────────────────────

    describe("obtenerDisponibilidades", () => {
        test("Si el médico no existe entonces lanza error", () => {
            medicoService.MedicoRepository.findById = jest.fn().mockReturnValue(undefined);
            expect(() => medicoService.obtenerDisponibilidades(99)).toThrow("Médico no encontrado");
        });

        test("Si el médico existe entonces devuelve sus disponibilidades", () => {
            const medico = new Medico(1, "user1", "123", "Juan", [], [], [], [
                { id: 1, diaSemana: "LUNES", horaInicio: "08:00", horaFin: "12:00" }
            ]);
            medicoService.MedicoRepository.findById = jest.fn().mockReturnValue(medico);
            expect(medicoService.obtenerDisponibilidades(1)).toEqual(medico.disponibilidades);
        });
    });

    // ── obtenerDisponibilidadPorId ────────────────────────────────────────────

    describe("obtenerDisponibilidadPorId", () => {
        test("Si el médico no existe entonces lanza error", () => {
            medicoService.MedicoRepository.findById = jest.fn().mockReturnValue(undefined);
            expect(() => medicoService.obtenerDisponibilidadPorId(99, 1)).toThrow("Médico no encontrado");
        });

        test("Si la disponibilidad no existe entonces lanza error", () => {
            const medico = new Medico(1, "user1", "123", "Juan", [], [], [], []);
            medicoService.MedicoRepository.findById = jest.fn().mockReturnValue(medico);
            expect(() => medicoService.obtenerDisponibilidadPorId(1, 99)).toThrow("Disponibilidad no encontrada");
        });

        test("Si existe entonces devuelve la disponibilidad correcta", () => {
            const disp = { id: 1, diaSemana: "LUNES", horaInicio: "08:00", horaFin: "12:00" };
            const medico = new Medico(1, "user1", "123", "Juan", [], [], [], [disp]);
            medicoService.MedicoRepository.findById = jest.fn().mockReturnValue(medico);
            expect(medicoService.obtenerDisponibilidadPorId(1, 1)).toEqual(disp);
        });
    });

    // ── crearDisponibilidad ───────────────────────────────────────────────────

    describe("crearDisponibilidad", () => {
        test("Si el médico no existe entonces lanza error", () => {
            medicoService.MedicoRepository.findById = jest.fn().mockReturnValue(undefined);
            expect(() => medicoService.crearDisponibilidad(99, { diaSemana: "LUNES", horaInicio: "08:00", horaFin: "12:00" })).toThrow("Médico no encontrado");
        });

        test("Si horaInicio es mayor a horaFin entonces lanza error", () => {
            const medico = new Medico(1, "user1", "123", "Juan", [], [], [], []);
            medicoService.MedicoRepository.findById = jest.fn().mockReturnValue(medico);
            expect(() => medicoService.crearDisponibilidad(1, { diaSemana: "LUNES", horaInicio: "12:00", horaFin: "08:00" })).toThrow("Hora inicio debe ser menor a hora fin");
        });

        test("Si el horario se solapa con uno existente entonces lanza error", () => {
            const medico = new Medico(1, "user1", "123", "Juan", [], [], [], [
                { id: 1, diaSemana: "LUNES", horaInicio: "08:00", horaFin: "12:00" }
            ]);
            medicoService.MedicoRepository.findById = jest.fn().mockReturnValue(medico);
            medicoService.MedicoRepository.save = jest.fn();
            expect(() => medicoService.crearDisponibilidad(1, { diaSemana: "LUNES", horaInicio: "10:00", horaFin: "14:00" })).toThrow("Horario ocupado para el médico en ese día y horario");
        });

        test("Si no hay conflictos entonces agrega la disponibilidad al médico", () => {
            const medico = new Medico(1, "user1", "123", "Juan", [], [], [], []);
            medicoService.MedicoRepository.findById = jest.fn().mockReturnValue(medico);
            medicoService.MedicoRepository.save = jest.fn().mockImplementation(m => m);
            const resultado = medicoService.crearDisponibilidad(1, { diaSemana: "LUNES", horaInicio: "08:00", horaFin: "12:00" });
            expect(resultado.disponibilidades).toHaveLength(1);
        });
    });

    // ── editarDisponibilidad ──────────────────────────────────────────────────

    describe("editarDisponibilidad", () => {
        test("Si el médico no existe entonces lanza error", () => {
            medicoService.MedicoRepository.findById = jest.fn().mockReturnValue(undefined);
            expect(() => medicoService.editarDisponibilidad(99, 1, { diaSemana: "LUNES", horaInicio: "08:00", horaFin: "12:00" })).toThrow("Médico no encontrado");
        });

        test("Si la disponibilidad no existe entonces lanza error", () => {
            const medico = new Medico(1, "user1", "123", "Juan", [], [], [], []);
            medicoService.MedicoRepository.findById = jest.fn().mockReturnValue(medico);
            expect(() => medicoService.editarDisponibilidad(1, 99, { diaSemana: "LUNES", horaInicio: "08:00", horaFin: "12:00" })).toThrow("Disponibilidad no encontrada");
        });

        test("Si el nuevo horario se solapa con otra disponibilidad entonces lanza error", () => {
            const medico = new Medico(1, "user1", "123", "Juan", [], [], [], [
                { id: 1, diaSemana: "LUNES", horaInicio: "08:00", horaFin: "12:00" },
                { id: 2, diaSemana: "LUNES", horaInicio: "14:00", horaFin: "18:00" }
            ]);
            medicoService.MedicoRepository.findById = jest.fn().mockReturnValue(medico);
            expect(() => medicoService.editarDisponibilidad(1, 1, { diaSemana: "LUNES", horaInicio: "13:00", horaFin: "17:00" })).toThrow("Horario ocupado para el médico en ese día y horario");
        });

        test("Si los datos son válidos entonces actualiza la disponibilidad", () => {
            const medico = new Medico(1, "user1", "123", "Juan", [], [], [], [
                { id: 1, diaSemana: "LUNES", horaInicio: "08:00", horaFin: "12:00" }
            ]);
            medicoService.MedicoRepository.findById = jest.fn().mockReturnValue(medico);
            medicoService.MedicoRepository.save = jest.fn().mockImplementation(m => m);
            const resultado = medicoService.editarDisponibilidad(1, 1, { diaSemana: "MIERCOLES", horaInicio: "09:00", horaFin: "13:00" });
            expect(resultado.disponibilidades[0]).toMatchObject({ diaSemana: "MIERCOLES", horaInicio: "09:00", horaFin: "13:00" });
        });
    });

    // ── eliminarDisponibilidad ────────────────────────────────────────────────

    describe("eliminarDisponibilidad", () => {
        test("Si el médico no existe entonces lanza error", () => {
            medicoService.MedicoRepository.findById = jest.fn().mockReturnValue(undefined);
            expect(() => medicoService.eliminarDisponibilidad(99, 1)).toThrow("Médico no encontrado");
        });

        test("Si la disponibilidad existe entonces la elimina", () => {
            const medico = new Medico(1, "user1", "123", "Juan", [], [], [], [
                { id: 1, diaSemana: "LUNES", horaInicio: "08:00", horaFin: "12:00" },
                { id: 2, diaSemana: "MARTES", horaInicio: "10:00", horaFin: "15:00" }
            ]);
            medicoService.MedicoRepository.findById = jest.fn().mockReturnValue(medico);
            medicoService.MedicoRepository.save = jest.fn();
            medicoService.eliminarDisponibilidad(1, 1);
            expect(medico.disponibilidades).toHaveLength(1);
            expect(medico.disponibilidades[0].id).toBe(2);
        });
    });
});