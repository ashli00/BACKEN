const { Router } = require('express');
// Asegúrate de que la ruta a tu controlador sea correcta según tu proyecto
const { obtenerEstados, crearEstado, actualizarEstado, eliminarEstado } = require('../controllers/estadoController');

const router = Router();

router.get('/', obtenerEstados);
router.post('/', crearEstado);
router.put('/:id', actualizarEstado);
router.delete('/:id', eliminarEstado);

consultas = router; // O exportarlo normalmente:
module.exports = router;