const Calificacion = require('../models/Calificacion');

exports.calificar = async (req, res) => {
    try {
        const { tecnico, servicio, puntaje, comentario } = req.body;

        const calificacion = await Calificacion.create({
            cliente: req.usuario.id,
            tecnico, servicio, puntaje, comentario
        });

        res.status(201).json({ mensaje: 'Calificación enviada correctamente', calificacion });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: err.message });
    }
};

exports.calificacionesTecnico = async (req, res) => {
    try {
        const calificaciones = await Calificacion.find({ tecnico: req.params.id })
            .populate('cliente', 'nombre');

        const promedio = calificaciones.length
            ? calificaciones.reduce((acc, c) => acc + c.puntaje, 0) / calificaciones.length
            : 0;

        res.json({ calificaciones, promedio: promedio.toFixed(1) });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: err.message });
    }
};