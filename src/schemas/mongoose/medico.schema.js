import mongoose from 'mongoose';
import { DiaSemana } from '../../enums/diaSemana.enum.js';

const medicoSchema = new mongoose.Schema ({
    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
    },
    matricula: {
        type: String,
        required: true,
        unique: true
    },
    nombre: {
        type: String,
        required: true
    },
    especialidades: [{
        nombre: String,
        duracionTurnoEnMins: Number,
        costoConsulta: Number
    }],
    practicas: [{
        codigo: String,
        nombre: String,
        duracionTurnoEnMins: Number,
        costo: Number
    }],
    sedes: [{
        nombre: String,
        direccion: String
    }],
    disponibilidades: [{
        diaSemana: {
            type: String,
            enum: Object.values(DiaSemana)
        },
        horaDesde: String,
        horaHasta: String 
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export default medicoSchema;