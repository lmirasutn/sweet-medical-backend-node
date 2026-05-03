import mongoose from 'mongoose';
import { DiaSemana } from '../../enums/diaSemana.enum.js';

const medicoSchema = new mongoose.Schema ({
    id: {
        type: Number,
        required: true,
        unique: true
    },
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
        id: Number,
        nombre: String,
        duracionTurnoEnMins: Number,
        costoConsulta: Number
    }],
    practicas: [{
        id: Number,
        codigo: String,
        nombre: String,
        duracionTurnoEnMins: Number,
        costo: Number
    }],
    sedes: [{
        id: Number,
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