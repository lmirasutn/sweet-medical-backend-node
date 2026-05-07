import mongoose from 'mongoose';
import { nivelCobertura } from '../../enums/nivelCobertura.enum.js';

const coberturaSchema = new mongoose.Schema({
    obraSocial: {
        type: String,
        required: true
    },
    plan: {
        type: String,
        required: true
    },
    especialidades: [{
        especialidad: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Especialidad'
        },
        nombre: String,
        nivelCobertura: {
            type: String,
            enum: Object.values(nivelCobertura)
        },
        porcentajeCubierto: {
            type: Number,
            min: 0,
            max: 100,
            default: 0
        }
    }],
    practicas: [{
        practica: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Practica'
        },
        codigo: String,
        nombre: String,
        nivelCobertura: {
            type: String,
            enum: Object.values(nivelCobertura)
        },
        porcentajeCubierto: {
            type: Number,
            min: 0,
            max: 100,
            default: 0
        }
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Índice compuesto para búsquedas frecuentes
coberturaSchema.index({ obraSocial: 1, plan: 1 });

export default coberturaSchema;
