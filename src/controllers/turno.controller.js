import { TurnoService } from "../services/turno.service.js";
import { BusquedaTurnoService } from "../services/busquedaTurno.service.js";
import { buscarTurnosSchema } from "../schemas/validation/busquedaTurno.schema.js";
/*
req y res son objetos de Express:

req (request): contiene todo lo que manda el cliente: params de la URL, body, headers, etc.
res (response): es lo que usas para responderle al cliente, con un código HTTP y un body JSON
El flujo correcto es:
cliente → request → controller → llama al service → devuelve resultado → controller → response → cliente
*/
export class TurnoController {
    constructor({ turnoService = TurnoService.instance(), busquedaTurnoService = BusquedaTurnoService.instance() } = {}) {
        this.turnoService = turnoService;
        this.busquedaTurnoService = busquedaTurnoService;
    }

    async altaTurno(req, res) {
        const { medicoId, pacienteId, fechaHora, sedeId, practicaId } = req.body;
        try {
            const turnoCreado = await this.turnoService.altaTurno(medicoId, pacienteId, fechaHora, sedeId, practicaId);
            res.status(201).json({ turno: turnoCreado });
        } catch (error) {
            if (error.message === "Médico no encontrado") {
                res.status(404).json({ error: error.message });
            } else {
                res.status(400).json({ error: error.message });
            }
        }
    }


    /*
    Para llamar al service con bajaTurno usamos try catch porque el service puede tirar errores con throw new Error(...):

    Si el turno no existe: throw new Error("Turno no encontrado")
    Si falta menos de 1 hora: throw new Error("No se puede cancelar...")

    Sin try catch esos errores harían caer la aplicación. Con try catch los atrapás y los convertís en respuestas HTTP con el código correspondiente.
    */
    async cancelarPorPaciente(req, res) {
        const { turnoId } = req.params;
        const { pacienteId, motivo } = req.body ?? {};
        try {
            const turno = await this.turnoService.cancelarPorPaciente(turnoId, pacienteId, motivo);
            res.status(200).json({ turno });
        } catch (error) {
            if (error.message === "Turno no encontrado") {
                res.status(404).json({ error: error.message });
            } else {
                res.status(400).json({ error: error.message });
            }
        }
    }

    async cancelarPorMedico(req, res) {
        const { turnoId } = req.params;
        const { medicoId, motivo } = req.body ?? {};
        try {
            const turno = await this.turnoService.cancelarPorMedico(turnoId, medicoId, motivo);
            res.status(200).json({ turno });
        } catch (error) {
            if (error.message === "Turno no encontrado") {
                res.status(404).json({ error: error.message });
            } else {
                res.status(400).json({ error: error.message });
            }
        }
    }

    async buscarTurnosConCobertura(req, res) {
        try {
            console.log(req.query);
console.log(req.body);
            const { pacienteId } = req.params;
            const filtros = buscarTurnosSchema.parse(req.query);
            const resultado = await this.busquedaTurnoService.buscarTurnosConCobertura(pacienteId, filtros);
            res.status(200).json(resultado);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}
