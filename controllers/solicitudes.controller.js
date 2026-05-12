const Solicitud = require('../models/Solicitud');

exports.crearSolicitud = async (req, res) => {
    try {
        // REVISAR ROL: req.usuario viene del middleware de auth
        if (req.usuario.rol === 'tecnico') {
            return res.status(403).json({ 
                mensaje: 'Acceso denegado: Los técnicos no pueden realizar solicitudes de servicio.' 
            });
        }

        const { servicio, mensaje } = req.body;

        const solicitud = await Solicitud.create({
            cliente: req.usuario.id,
            servicio, 
            mensaje
        });

        res.status(201).json({ mensaje: 'Solicitud enviada correctamente', solicitud });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: err.message });
    }
};

exports.misSolicitudes = async (req, res) => {
    try {
        const solicitudes = await Solicitud.find({ cliente: req.usuario.id })
            .populate('servicio');

        res.json(solicitudes);
    } catch (err) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: err.message });
    }
};

exports.solicitudesRecibidas = async (req, res) => {
    try {
        const solicitudes = await Solicitud.find()
            .populate({
                path: 'servicio',
                match: { tecnico: req.usuario.id }
            })
            .populate('cliente', 'nombre email contacto');

        const filtradas = solicitudes.filter(s => s.servicio !== null);
        res.json(filtradas);
    } catch (err) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: err.message });
    }
};

exports.actualizarEstado = async (req, res) => {
    try {
        const { estado } = req.body;

        const solicitud = await Solicitud.findByIdAndUpdate(
            req.params.id,
            { estado },
            { new: true }
        );

        res.json({ mensaje: 'Estado actualizado', solicitud });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: err.message });
    }
};