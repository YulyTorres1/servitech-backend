const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth.middleware');
const { calificar, calificacionesTecnico } = require('../controllers/calificaciones.controller');

router.post('/', auth, calificar);
router.get('/tecnico/:id', calificacionesTecnico);

module.exports = router;