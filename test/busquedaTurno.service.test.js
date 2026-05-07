import { BusquedaTurnoService } from "../src/services/busquedaTurno.service.js";
import { TurnoRepository } from "../src/repositories/turno.repository.js";
import { CoberturaRepository } from "../src/repositories/cobertura.repository.js";
import { PacienteRepository } from "../src/repositories/paciente.repository.js";
import { MedicoRepository } from "../src/repositories/medico.repository.js";
import { describe, expect, test, beforeEach, jest } from '@jest/globals';
import { nivelCobertura } from "../src/enums/nivelCobertura.enum.js";

describe("BusquedaTurnoService", () => {
    let busquedaTurnoService;
    let mockTurnoRepository;
    let mockCoberturaRepository;
    let mockPacienteRepository;
    let mockMedicoRepository;

    beforeEach(() => {
        mockTurnoRepository = {
            buscarTurnosDisponibles: jest.fn()
        };
        mockCoberturaRepository = {
            findByObraSocialAndPlan: jest.fn()
        };
        mockPacienteRepository = {
            findById: jest.fn()
        };
        mockMedicoRepository = {
            findById: jest.fn()
        };

        busquedaTurnoService = new BusquedaTurnoService({
            turnoRepository: mockTurnoRepository,
            coberturaRepository: mockCoberturaRepository,
            pacienteRepository: mockPacienteRepository,
            medicoRepository: mockMedicoRepository
        });
    });

    describe('buscarTurnosConCobertura', () => {
        test('Busca turnos exitosamente y calcula cobertura total', async () => {
            // Mock del paciente
            mockPacienteRepository.findById.mockResolvedValue({
                _id: 'paciente_1',
                obraSocial: 'OSDE',
                plan: 'Plan 210'
            });

            // Mock de turnos disponibles
            mockTurnoRepository.buscarTurnosDisponibles.mockResolvedValue({
                turnos: [
                    {
                        _id: 'turno_1',
                        medico: 'medico_1',
                        especialidad: 'Cardiología',
                        practica: null,
                        sede: 'sede_1',
                        fechaHora: new Date('2026-05-15T10:00:00'),
                        costo: 500,
                        estado: 'disponible'
                    }
                ],
                total: 1,
                pagina: 1,
                paginas: 1
            });

            // Mock de cobertura
            mockCoberturaRepository.findByObraSocialAndPlan.mockResolvedValue({
                obraSocial: 'OSDE',
                plan: 'Plan 210',
                especialidades: [
                    {
                        nombre: 'Cardiología',
                        nivelCobertura: 'total',
                        porcentajeCubierto: 100
                    }
                ]
            });

            // Mock del médico
            mockMedicoRepository.findById.mockResolvedValue({
                _id: 'medico_1',
                nombre: 'Dr. García',
                matricula: 'MP-123456'
            });

            const filtros = { page: 1, limit: 10 };
            const resultado = await busquedaTurnoService.buscarTurnosConCobertura('paciente_1', filtros);

            expect(resultado.turnos).toHaveLength(1);
            expect(resultado.turnos[0].cobertura).toBe('total');
            expect(resultado.turnos[0].porcentajeCubierto).toBe(100);
            expect(resultado.turnos[0].costoPaciente).toBe(0);
            expect(resultado.turnos[0].costoObraSocial).toBe(500);
        });

        test('Calcula cobertura parcial correctamente', async () => {
            mockPacienteRepository.findById.mockResolvedValue({
                obraSocial: 'OSDE',
                plan: 'Plan 210'
            });

            mockTurnoRepository.buscarTurnosDisponibles.mockResolvedValue({
                turnos: [
                    {
                        _id: 'turno_2',
                        medico: 'medico_2',
                        especialidad: 'Dermatología',
                        practica: null,
                        fechaHora: new Date('2026-05-16T14:00:00'),
                        costo: 300,
                        estado: 'disponible'
                    }
                ],
                total: 1,
                pagina: 1,
                paginas: 1
            });

            mockCoberturaRepository.findByObraSocialAndPlan.mockResolvedValue({
                especialidades: [
                    {
                        nombre: 'Dermatología',
                        nivelCobertura: 'parcial',
                        porcentajeCubierto: 60
                    }
                ]
            });

            mockMedicoRepository.findById.mockResolvedValue({
                _id: 'medico_2',
                nombre: 'Dra. López',
                matricula: 'MP-789012'
            });

            const resultado = await busquedaTurnoService.buscarTurnosConCobertura('paciente_1', {});

            expect(resultado.turnos[0].cobertura).toBe('parcial');
            expect(resultado.turnos[0].porcentajeCubierto).toBe(60);
            expect(resultado.turnos[0].costoPaciente).toBe(120); // 40% de 300
            expect(resultado.turnos[0].costoObraSocial).toBe(180); // 60% de 300
        });

        test('Maneja especialidades no cubiertas', async () => {
            mockPacienteRepository.findById.mockResolvedValue({
                obraSocial: 'OSDE',
                plan: 'Plan 210'
            });

            mockTurnoRepository.buscarTurnosDisponibles.mockResolvedValue({
                turnos: [
                    {
                        _id: 'turno_3',
                        medico: 'medico_1',
                        especialidad: 'Cirugía Plástica',
                        practica: null,
                        fechaHora: new Date('2026-05-17T11:00:00'),
                        costo: 1000,
                        estado: 'disponible'
                    }
                ],
                total: 1,
                pagina: 1,
                paginas: 1
            });

            // Cobertura sin esta especialidad
            mockCoberturaRepository.findByObraSocialAndPlan.mockResolvedValue({
                especialidades: [
                    {
                        nombre: 'Cardiología',
                        nivelCobertura: 'total',
                        porcentajeCubierto: 100
                    }
                ]
            });

            mockMedicoRepository.findById.mockResolvedValue({
                _id: 'medico_1',
                nombre: 'Dr. García',
                matricula: 'MP-123456'
            });

            const resultado = await busquedaTurnoService.buscarTurnosConCobertura('paciente_1', {});

            expect(resultado.turnos[0].cobertura).toBe('no_cubierta');
            expect(resultado.turnos[0].porcentajeCubierto).toBe(0);
            expect(resultado.turnos[0].costoPaciente).toBe(1000); // Paciente paga todo
            expect(resultado.turnos[0].costoObraSocial).toBe(0); // Obra social no cubre nada
        });

        test('Lanza error si el paciente no existe', async () => {
            mockPacienteRepository.findById.mockRejectedValue(
                new Error('Paciente no encontrado')
            );

            await expect(
                busquedaTurnoService.buscarTurnosConCobertura('paciente_inexistente', {})
            ).rejects.toThrow('Paciente no encontrado');
        });
    });

    describe('_validarFiltros', () => {
        test('Valida rango de fechas inválidas', () => {
            const filtros = {
                fechaInicio: '2026-06-01',
                fechaFin: '2026-05-01' // Fin antes de inicio
            };

            expect(() => {
                busquedaTurnoService._validarFiltros(filtros);
            }).toThrow('La fecha de inicio debe ser anterior a la fecha final');
        });

        test('Valida límite de resultados', () => {
            const filtrosInvalido = { limit: 200 };
            expect(() => {
                busquedaTurnoService._validarFiltros(filtrosInvalido);
            }).toThrow('El límite debe estar entre 1 y 100');
        });

        test('Valida parámetro sortBy', () => {
            const filtrosInvalido = { sortBy: 'campo_inexistente' };
            expect(() => {
                busquedaTurnoService._validarFiltros(filtrosInvalido);
            }).toThrow('sortBy debe ser uno de');
        });
    });
});
