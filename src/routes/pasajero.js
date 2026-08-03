const express = require('express');
const router = express.Router();
const pasajeroController = require('../controllers/pasajeroController');

// Definición de las rutas para el CRUD de pasajeros
router.get('/', pasajeroController.obtenerTodos);
router.get('/:id', pasajeroController.obtenerPorId);
router.post('/', pasajeroController.crear);
router.put('/:id', pasajeroController.actualizar);
router.delete('/:id', pasajeroController.eliminar);

module.exports = router;