const express = require('express');
const router = express.Router();
const vehiculoController = require('../controllers/vehiculoController');

// Ruta para actualizar el perfil completo del usuario y su vehículo vinculado
router.put('/perfil-completo/:id', vehiculoController.actualizarPerfilCompleto);

// Definición de las rutas para el CRUD tradicional de vehículos
router.get('/', vehiculoController.obtenerTodos);
router.get('/:id', vehiculoController.obtenerPorId);
router.post('/', vehiculoController.crear);
router.put('/:id', vehiculoController.actualizar);
router.delete('/:id', vehiculoController.eliminar);

module.exports = router;