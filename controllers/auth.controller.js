const Usuario = require('../models/Usuario');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.registro = async (req, res) => {
    try {
        const { nombre, email, contraseña, rol, especialidad, experiencia, contacto } = req.body;

        const existe = await Usuario.findOne({ email });
        if (existe) return res.status(400).json({ mensaje: 'El email ya está registrado' });

        const hash = await bcrypt.hash(contraseña, 10);

        const usuario = await Usuario.create({
            nombre, email, contraseña: hash, rol,
            especialidad, experiencia, contacto
        });

        res.status(201).json({ mensaje: 'Usuario registrado correctamente', usuario });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: err.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, contraseña } = req.body;

        const usuario = await Usuario.findOne({ email });
        if (!usuario) return res.status(404).json({ mensaje: 'Usuario no encontrado' });

        const valida = await bcrypt.compare(contraseña, usuario.contraseña);
        if (!valida) return res.status(401).json({ mensaje: 'Contraseña incorrecta' });

        const token = jwt.sign(
            { id: usuario._id, rol: usuario.rol },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.json({ token, usuario });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: err.message });
    }
};