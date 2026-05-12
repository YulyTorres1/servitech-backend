const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema({
    nombre:       { type: String, required: true },
    email:        { type: String, required: true, unique: true },
    contraseña:   { type: String, required: true },
    rol:          { type: String, enum: ['cliente', 'tecnico'], required: true },
    especialidad: { type: String },
    experiencia:  { type: String },
    contacto:     { type: String },
    destacado:    { type: Boolean, default: false },
    premium:      { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Usuario', usuarioSchema);