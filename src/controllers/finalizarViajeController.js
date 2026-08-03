const finalizarViajeService = require('../services/finalizarViajeService');

const finalizarViajeController = {
    obtenerTodos: async (req, res) => {
        try {
            const finalizaciones = await finalizarViajeService.obtenerFinalizaciones();
            res.status(200).json(finalizaciones);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener las finalizaciones de viaje', detalle: error.message });
        }
    },

    obtenerPorId: async (req, res) => {
        try {
            const finalizacion = await finalizarViajeService.obtenerFinalizacionPorId(req.params.id);
            if (!finalizacion) {
                return res.status(404).json({ mensaje: 'Finalización de viaje no encontrada' });
            }
            res.status(200).json(finalizacion);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener la finalización de viaje', detalle: error.message });
        }
    },

    crear: async (req, res) => {
        try {
            const resultado = await finalizarViajeService.crearFinalizacion(req.body);
            res.status(201).json({ mensaje: 'Finalización de viaje creada exitosamente', id: resultado.insertId });
        } catch (error) {
            res.status(500).json({ error: 'Error al crear la finalización de viaje', detalle: error.message });
        }
    },

    actualizar: async (req, res) => {
        try {
            const resultado = await finalizarViajeService.actualizarFinalizacion(req.params.id, req.body);
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensaje: 'Finalización de viaje no encontrada' });
            }
            res.status(200).json({ mensaje: 'Finalización de viaje actualizada exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al actualizar la finalización de viaje', detalle: error.message });
        }
    },

    eliminar: async (req, res) => {
        try {
            const resultado = await finalizarViajeService.eliminarFinalizacion(req.params.id);
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensaje: 'Finalización de viaje no encontrada' });
            }
            res.status(200).json({ mensaje: 'Finalización de viaje eliminada exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al eliminar la finalización de viaje', detalle: error.message });
        }
    }
};

module.exports = finalizarViajeController;