const express = require('express');
const router = express.Router();
const viajeController = require('../controllers/viajeController');

// Rutas configuradas en singular según Swagger (/api/viaje)
router.get('/', viajeController.obtenerTodos);
router.patch('/:id/estado', viajeController.actualizarEstado); // <-- AGREGA ESTA LÍNEA AQUÍ
router.get('/:id', viajeController.obtenerPorId);
router.post('/', viajeController.crear);
router.put('/:id', viajeController.actualizar);
router.delete('/:id', viajeController.eliminar);

module.exports = router;