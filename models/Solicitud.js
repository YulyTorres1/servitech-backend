const mongoose = require('mongoose');

const solicitudSchema = new mongoose.Schema({
    cliente:  { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
    servicio: { type: mongoose.Schema.Types.ObjectId, ref: 'Servicio', required: true },
    estado:   { type: String, enum: ['pendiente', 'aceptada', 'rechazada', 'completada'], default: 'pendiente' },
    mensaje:  { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Solicitud', solicitudSchema);