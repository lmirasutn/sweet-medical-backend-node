import { TurnoRepository } from '../repositories/turno.repository.js';
import { CoberturaRepository } from '../repositories/cobertura.repository.js';
import { PacienteRepository } from '../repositories/paciente.repository.js';
import { MedicoRepository } from '../repositories/medico.repository.js';
import { nivelCobertura } from '../enums/nivelCobertura.enum.js';

export class BusquedaTurnoService {

    constructor({
        turnoRepository = TurnoRepository.instance(),
        coberturaRepository = CoberturaRepository.instance(),
        pacienteRepository = PacienteRepository.instance(),
        medicoRepository = MedicoRepository.instance()
    } = {}) {

        this.turnoRepository = turnoRepository;
        this.coberturaRepository = coberturaRepository;
        this.pacienteRepository = pacienteRepository;
        this.medicoRepository = medicoRepository;
    }

    static instance() {
        this._instance ||= new BusquedaTurnoService();
        return this._instance;
    }

    async buscarTurnosConCobertura(pacienteId, filtros) {

        try {

            if (!pacienteId || typeof pacienteId !== 'string') {
                throw new Error('ID de paciente inválido o no proporcionado');
            }

            console.log(
                `Buscando turnos para paciente: ${pacienteId}`,
                filtros
            );


            const paciente =
                await this.pacienteRepository.findById(
                    pacienteId
                );

            if (!paciente) {
                throw new Error(
                    `Paciente no encontrado con ID: ${pacienteId}`
                );
            }

            console.log(
                `Paciente encontrado: ${paciente.nombre}`
            );


            const resultadoBusqueda =
                await this.turnoRepository
                    .buscarTurnosDisponibles(filtros);

            console.log(
                `Encontrados ${resultadoBusqueda.total} turnos`
            );

            // =========================
            // SIN RESULTADOS
            // =========================

            if (resultadoBusqueda.total === 0) {

                return {
                    turnos: [],

                    paginacion: {
                        total: 0,
                        pagina: filtros.page || 1,
                        paginas: 0,
                        limit: filtros.limit || 10
                    },

                    paciente: {
                        obraSocial:
                            paciente.obraSocial?.nombre || null,

                        plan:
                            paciente.plan || null
                    },

                    mensaje:
                        'No se encontraron turnos disponibles'
                };
            }

            let cobertura = null;

            try {

                cobertura =
                    await this.coberturaRepository
                        .findByObraSocialAndPlan(
                            paciente.obraSocial,
                            paciente.plan
                        );

            } catch (error) {

                console.warn(
                    'No se encontró cobertura:',
                    error.message
                );
            }


            const turnosEnriquecidos =
                await Promise.all(

                    resultadoBusqueda.turnos.map(
                        turno =>
                            this._enriquecerTurnoConCobertura(
                                turno,
                                cobertura
                            )
                    )
                );

            console.log(
                `Enriquecidos ${turnosEnriquecidos.length} turnos`
            );

            // =========================
            // RESPONSE FINAL
            // =========================

            return {

                turnos: turnosEnriquecidos,

                paginacion: {
                    total: resultadoBusqueda.total,
                    pagina: resultadoBusqueda.pagina,
                    paginas: resultadoBusqueda.paginas,
                    limit: filtros.limit || 10
                },

                paciente: {
                    obraSocial:
                        paciente.obraSocial?.nombre || null,

                    plan:
                        paciente.plan || null
                }
            };

        } catch (error) {

            console.error(
                'Error en buscarTurnosConCobertura:',
                error
            );

            throw error;
        }
    }

    async _enriquecerTurnoConCobertura(turno, cobertura) {

        try {

            let medico = null;

            try {

                medico =
                    await this.medicoRepository.findById(
                        turno.medico._id || turno.medico
                    );

            } catch (error) {

                console.warn(
                    `Médico no encontrado para turno ${turno._id}`
                );

                medico = {
                    _id: turno.medico?._id || turno.medico,
                    nombre: 'Médico no disponible',
                    matricula: 'N/A'
                };
            }

            const infoCoverage =
                this._calcularCobertura(
                    turno,
                    cobertura
                );

            return {

                id: turno._id,

                medico: {
                    id: medico._id,
                    nombre: medico.nombre,
                    matricula: medico.matricula
                },

                practica: turno.practica
                    ? {
                        id: turno.practica._id,
                        codigo: turno.practica.codigo,
                        nombre: turno.practica.nombre
                    }
                    : null,

                sede: turno.sede
                    ? {
                        id: turno.sede._id,
                        nombre: turno.sede.nombre
                    }
                    : null,

                fechaHora: turno.fechaHora,

                costoBase:
                    turno.costo
                    || turno.practica?.costo
                    || 0,

                cobertura:
                    infoCoverage.nivel,

                porcentajeCubierto:
                    infoCoverage.porcentaje,

                costoPaciente:
                    infoCoverage.costoPaciente,

                costoObraSocial:
                    infoCoverage.costoObraSocial,

                detalleCobertura:
                    infoCoverage.detalle
            };

        } catch (error) {

            console.error(
                `Error enriqueciendo turno ${turno._id}:`,
                error
            );

            return {

                id: turno._id,

                medico: {
                    id:
                        turno.medico?._id
                        || turno.medico
                        || null,

                    nombre:
                        'Error al cargar médico',

                    matricula:
                        'N/A'
                },

                practica: null,

                sede: null,

                fechaHora: turno.fechaHora,

                costoBase:
                    turno.costo || 0,

                cobertura:
                    'ERROR',

                porcentajeCubierto:
                    0,

                costoPaciente:
                    turno.costo || 0,

                costoObraSocial:
                    0,

                detalleCobertura:
                    'Error al calcular cobertura'
            };
        }
    }

    _calcularCobertura(turno, cobertura) {

        let itemCobertura = null;

        if (
            turno.practica
            &&
            cobertura?.practicas
        ) {

            itemCobertura =
                cobertura.practicas.find(
                    p =>
                        String(p.practica)
                        ===
                        String(turno.practica._id)
                );
        }

        if (!itemCobertura) {

            const costo =
                turno.costo
                || turno.practica?.costo
                || 0;

            return {

                nivel:
                    nivelCobertura.NO_CUBIERTA,

                porcentaje:
                    0,

                costoPaciente:
                    costo,

                costoObraSocial:
                    0,

                detalle:
                    'Práctica no cubierta'
            };
        }
        
        const costo =
            turno.costo
            || turno.practica?.costo
            || 0;

        const porcentajeCubierto =
            itemCobertura.porcentajeCubierto || 0;

        const costoObraSocial =
            costo * (porcentajeCubierto / 100);

        const costoPaciente =
            costo - costoObraSocial;

        return {

            nivel:
                itemCobertura.nivelCobertura
                || nivelCobertura.PARCIAL,

            porcentaje:
                porcentajeCubierto,

            costoPaciente:
                Math.round(costoPaciente * 100) / 100,

            costoObraSocial:
                Math.round(costoObraSocial * 100) / 100,

            detalle:
                itemCobertura.nivelCobertura
                === nivelCobertura.TOTAL
                    ? 'Cobertura total'
                    : `Cobertura ${porcentajeCubierto}%`
        };
    }
}