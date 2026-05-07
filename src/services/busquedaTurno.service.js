import { TurnoRepository } from '../repositories/turno.repository.js';
import { CoberturaRepository } from '../repositories/cobertura.repository.js';
import { PacienteRepository } from '../repositories/paciente.repository.js';
import { MedicoRepository } from '../repositories/medico.repository.js';
import { ObraSocialRepository } from '../repositories/obraSocial.repository.js';
import { nivelCobertura } from '../enums/nivelCobertura.enum.js';

export class BusquedaTurnoService {

    constructor({
        turnoRepository = TurnoRepository.instance(),
        coberturaRepository = CoberturaRepository.instance(),
        pacienteRepository = PacienteRepository.instance(),
        medicoRepository = MedicoRepository.instance(),
        obraSocialRepository = ObraSocialRepository.instance()
    } = {}) {

        this.turnoRepository = turnoRepository;
        this.coberturaRepository = coberturaRepository;
        this.pacienteRepository = pacienteRepository;
        this.medicoRepository = medicoRepository;
        this.obraSocialRepository = obraSocialRepository;
    }

    static instance() {
        this._instance ||= new BusquedaTurnoService();
        return this._instance;
    }

    async buscarTurnosConCobertura(pacienteId, filtros) {

        try {

            if (!pacienteId || typeof pacienteId !== 'string') {
                throw new Error(
                    'ID de paciente inválido o no proporcionado'
                );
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

            const stringId = value => {
                if (value == null) return null;
                if (typeof value === 'string') return value;
                if (value?.toHexString && typeof value.toHexString === 'function') {
                    return value.toHexString();
                }
                if (typeof value === 'object') {
                    if (value._id != null && value._id !== value) return stringId(value._id);
                    if (value.id != null && value.id !== value) return stringId(value.id);
                    if (value.$oid != null && value.$oid !== value) return stringId(value.$oid);
                }
                if (typeof value.toString === 'function') {
                    const str = value.toString();
                    return str === '[object Object]' ? null : str;
                }
                return null;
            };

            const obraSocialId = stringId(paciente.obraSocial);

            const obraSocial = obraSocialId
                ? await this.obraSocialRepository.findById(obraSocialId)
                : null;
            console.log(obraSocial ? `Obra social encontrada: ${obraSocial}` : 'Paciente sin obra social');
           
            const resultadoBusqueda =
                await this.turnoRepository
                    .buscarTurnosDisponibles(filtros);

            console.log(
                `Encontrados ${resultadoBusqueda.total} turnos`
            );

            const pacientePlanId = stringId(paciente.plan);
            console.log(pacientePlanId);
            const planPaciente =
                obraSocial?.planes?.find(plan => {
                    const planId = stringId(plan._id);
                    console.log(planId);
                    console.log(pacientePlanId);
                    const planNombre = stringId(plan.nombre);
                    console.log(planNombre);
                    return (
                        pacientePlanId && (
                            planId === pacientePlanId ||
                            planNombre === pacientePlanId
                        )
                    );
                });

            const planResponse = planPaciente
                ? { id: stringId(planPaciente._id), nombre: planPaciente.nombre }
                : (pacientePlanId && !/^[0-9a-fA-F]{24}$/.test(pacientePlanId)
                    ? { id: pacientePlanId, nombre: pacientePlanId }
                    : null);

            if (resultadoBusqueda.total === 0) {

                return {

                    turnos: [],

                    paginacion: {
                        total: 0,
                        pagina: filtros.page || 1,
                        paginas: 0,
                        limit: filtros.limit || 10,
                        hasNext: false,
                        hasPrevious: false
                    },

                    filtrosAplicados:
                        this._buildFiltrosAplicados(filtros),

                    paciente: {

                        id: paciente._id,

                        obraSocial:
                            obraSocial
                                ? {
                                    id:
                                        obraSocial._id,

                                    nombre:
                                        obraSocial.nombre
                                }
                                : null,



                        plan: obraSocial.planes.find(p => stringId(p._id) === pacientePlanId)
                            ? { id: pacientePlanId, nombre: obraSocial.planes.find(p => stringId(p._id) === pacientePlanId).nombre }
                            : (pacientePlanId && !/^[0-9a-fA-F]{24}$/.test(pacientePlanId)
                                ? { id: pacientePlanId, nombre: pacientePlanId }
                                : null)
                    },

                    mensaje:
                        'No se encontraron turnos disponibles'
                };
            }

            let cobertura = null;

            try {

                cobertura =
                    await this.coberturaRepository.findByObraSocialAndPlan(
                        obraSocial.nombre,
                        planPaciente.nombre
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

            return {

                turnos: turnosEnriquecidos,

                paginacion: {
                    total:
                        resultadoBusqueda.total,

                    pagina:
                        resultadoBusqueda.pagina,

                    paginas:
                        resultadoBusqueda.paginas,

                    limit:
                        filtros.limit || 10,

                    hasNext:
                        resultadoBusqueda.pagina
                        <
                        resultadoBusqueda.paginas,

                    hasPrevious:
                        resultadoBusqueda.pagina > 1
                },

                filtrosAplicados:
                    this._buildFiltrosAplicados(filtros),

                paciente: {

                    id: paciente._id,

                    obraSocial:
                        obraSocial
                            ? {
                                id:
                                    obraSocial._id,

                                nombre:
                                    obraSocial.nombre
                            }
                            : null,

                    plan: planResponse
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

                    _id:
                        turno.medico?._id
                        || turno.medico,

                    nombre:
                        'Médico no disponible',

                    matricula:
                        'N/A'
                };
            }

            const infoCoverage =
                this._calcularCobertura(
                    turno,
                    cobertura
                );

            const costoBase =
                turno.costo
                || turno.practica?.costo
                || 0;

            return {

                id: turno._id,

                medico: {
                    id: medico._id,
                    nombre: medico.nombre,
                    matricula: medico.matricula
                },

                especialidad:
                    turno.especialidad
                        ? {
                            id:
                                turno.especialidad._id,

                            nombre:
                                turno.especialidad.nombre
                        }
                        : null,

                practica:
                    turno.practica
                        ? {
                            id:
                                turno.practica._id,

                            codigo:
                                turno.practica.codigo,

                            nombre:
                                turno.practica.nombre
                        }
                        : null,

                sede:
                    turno.sede
                        ? {
                            id:
                                turno.sede._id,

                            nombre:
                                turno.sede.nombre,

                            direccion:
                                turno.sede.direccion || null
                        }
                        : null,

                fechaHora:
                    turno.fechaHora,

                duracionMinutos:
                    turno.duracionMinutos
                    || turno.duracion
                    || null,

                cobertura: {

                    codigo:
                        infoCoverage.nivel,

                    descripcion:
                        infoCoverage.detalle,

                    porcentajeCubierto:
                        infoCoverage.porcentaje
                },

                costos: {

                    costoBase,

                    costoPaciente:
                        infoCoverage.costoPaciente,

                    costoObraSocial:
                        infoCoverage.costoObraSocial,

                    moneda:
                        'ARS'
                },

                disponible:
                    turno.disponible ?? true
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

                especialidad: null,

                practica: null,

                sede: null,

                fechaHora:
                    turno.fechaHora,

                duracionMinutos: null,

                cobertura: {

                    codigo:
                        'ERROR',

                    descripcion:
                        'Error al calcular cobertura',

                    porcentajeCubierto:
                        0
                },

                costos: {

                    costoBase:
                        turno.costo || 0,

                    costoPaciente:
                        turno.costo || 0,

                    costoObraSocial:
                        0,

                    moneda:
                        'ARS'
                },

                disponible: false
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
            console.log("PRACTICAS: ", cobertura.practicas);
            console.log("TURNOS: ", turno.practica._id);

            itemCobertura =
    cobertura.practicas.find(
        p =>
            (
                p.practica?._id || p.practica
            ).toString()
            ===
            (
                turno.practica?._id || turno.practica
            ).toString()
    );
        }

        const costo =
            turno.costo
            || turno.practica?.costo
            || 0;

        if (!itemCobertura) {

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

    _buildFiltrosAplicados(filtros) {

        return {

            medicoId:
                filtros.medicoId || null,

            especialidadId:
                filtros.especialidadId || null,

            practicaId:
                filtros.practicaId || null,

            sedeId:
                filtros.sedeId || null,

            fechaDesde:
                filtros.fechaDesde || null,

            fechaHasta:
                filtros.fechaHasta || null,

            sortBy:
                filtros.sortBy || 'fechaHora',

            sortOrder:
                filtros.sortOrder || 'asc'
        };
    }
}