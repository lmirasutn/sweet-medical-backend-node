import mongoose from 'mongoose';

const pacienteSchema = new mongoose.Schema ({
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
    dni: {
        type: String,
        required: true,
        unique: true
    },
    nombre: {
        type: String,
        required: true
    },
    obraSocial: {
        type: String,
        required: true
    },
    plan: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export default pacienteSchema;