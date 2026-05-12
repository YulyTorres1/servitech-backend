const mongoose = require('mongoose');

const servicioSchema = new mongoose.Schema({
    tecnico:     { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
    titulo:      { type: String, required: true },
    descripcion: { type: String, required: true },
    categoria:   { type: String, required: true },
    precio:      { type: Number, required: true },
    disponible:  { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Servicio', servicioSchema);