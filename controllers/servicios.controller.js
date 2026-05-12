const Servicio = require('../models/Servicio');

exports.crearServicio = async (req, res) => {
    try {
        const { titulo, descripcion, categoria, precio } = req.body;

        const servicio = await Servicio.create({
            tecnico: req.usuario.id,
            titulo, descripcion, categoria, precio
        });

        res.status(201).json({ mensaje: 'Servicio creado correctamente', servicio });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: err.message });
    }
};

exports.obtenerServicios = async (req, res) => {
    try {
        const servicios = await Servicio.find({ disponible: true })
            .populate('tecnico', 'nombre especialidad contacto');

        res.json(servicios);
    } catch (err) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: err.message });
    }
};

exports.obtenerMisServicios = async (req, res) => {
    try {
        const servicios = await Servicio.find({ tecnico: req.usuario.id });
        res.json(servicios);
    } catch (err) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: err.message });
    }
};

exports.eliminarServicio = async (req, res) => {
    try {
        await Servicio.findByIdAndDelete(req.params.id);
        res.json({ mensaje: 'Servicio eliminado correctamente' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: err.message });
    }
};