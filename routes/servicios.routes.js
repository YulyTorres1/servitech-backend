const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth.middleware');
const {
    crearServicio,
    obtenerServicios,
    obtenerMisServicios,
    eliminarServicio
} = require('../controllers/servicios.controller');

router.get('/', obtenerServicios);
router.post('/', auth, crearServicio);
router.get('/mis-servicios', auth, obtenerMisServicios);
router.delete('/:id', auth, eliminarServicio);

module.exports = router;