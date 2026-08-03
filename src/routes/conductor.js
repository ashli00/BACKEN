const express = require('express');
const router = express.Router();
const conductorController = require('../controllers/conductorController');

// Definición de las rutas para el CRUD de conductores
router.get('/', conductorController.obtenerTodos);
router.get('/:id', conductorController.obtenerPorId);
router.post('/', conductorController.crear);
router.put('/:id', conductorController.actualizar);
router.delete('/:id', conductorController.eliminar);

module.exports = router;