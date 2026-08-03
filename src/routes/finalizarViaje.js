const express = require('express');
const router = express.Router();
const finalizarViajeController = require('../controllers/finalizarViajeController');

router.get('/', finalizarViajeController.obtenerTodos);
router.get('/:id', finalizarViajeController.obtenerPorId);
router.post('/', finalizarViajeController.crear);
router.put('/:id', finalizarViajeController.actualizar);
router.delete('/:id', finalizarViajeController.eliminar);

module.exports = router;