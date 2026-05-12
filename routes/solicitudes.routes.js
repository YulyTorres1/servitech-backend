const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth.middleware');
const {
    crearSolicitud,
    misSolicitudes,
    solicitudesRecibidas,
    actualizarEstado
} = require('../controllers/solicitudes.controller');

router.post('/', auth, crearSolicitud);
router.get('/mis-solicitudes', auth, misSolicitudes);
router.get('/recibidas', auth, solicitudesRecibidas);
router.put('/:id', auth, actualizarEstado);

module.exports = router;