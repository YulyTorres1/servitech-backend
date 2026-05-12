const mongoose = require('mongoose');

const calificacionSchema = new mongoose.Schema({
    cliente:  { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
    tecnico:  { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
    servicio: { type: mongoose.Schema.Types.ObjectId, ref: 'Servicio', required: true },
    puntaje:  { type: Number, min: 1, max: 5, required: true },
    comentario: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Calificacion', calificacionSchema);