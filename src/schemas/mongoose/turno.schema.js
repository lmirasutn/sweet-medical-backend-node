import mongoose from 'mongoose';
import { EstadoTurno } from "../../enums/estadoTurno.enum.js";

const turnoSchema = new mongoose.Schema({
    id: {
        type: Number,
        required: true,
        unique: true
    },
    medico: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Medico',
        required: true
    },
    paciente: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Paciente',
        required: true
    },
    fechaHora: {
        type: Date,
        required: true
    },
    sede: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Sede'
    },
    practica: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Practica'
    },
    estado: {
        type: String,
        enum: Object.values(EstadoTurno),
        required: true
    },
    historialEstados: [{
        fechaHoraIngreso: Date,
        estado: String,
        turnoId: Number,
        usuario: mongoose.Schema.Types.ObjectId,
        motivo: String
    }],
    costo: {
        type: Number,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export default turnoSchema;