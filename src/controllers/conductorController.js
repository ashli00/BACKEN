const conductorService = require('../services/conductorService');

const conductorController = {
    obtenerTodos: async (req, res) => {
        try {
            const conductores = await conductorService.obtenerConductores();
            res.status(200).json(conductores);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener los conductores', detalle: error.message });
        }
    },

    obtenerPorId: async (req, res) => {
        try {
            const conductor = await conductorService.obtenerConductorPorId(req.params.id);
            if (!conductor) {
                return res.status(404).json({ mensaje: 'Conductor no encontrado' });
            }
            res.status(200).json(conductor);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener el conductor', detalle: error.message });
        }
    },

    crear: async (req, res) => {
        try {
            const resultado = await conductorService.crearConductor(req.body);
            res.status(201).json({ mensaje: 'Conductor creado exitosamente', id: resultado.insertId });
        } catch (error) {
            res.status(500).json({ error: 'Error al crear el conductor', detalle: error.message });
        }
    },

    actualizar: async (req, res) => {
        try {
            const resultado = await conductorService.actualizarConductor(req.params.id, req.body);
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensaje: 'Conductor no encontrado' });
            }
            res.status(200).json({ mensaje: 'Conductor actualizado exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al actualizar el conductor', detalle: error.message });
        }
    },

    eliminar: async (req, res) => {
        try {
            const resultado = await conductorService.eliminarConductor(req.params.id);
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensaje: 'Conductor no encontrado' });
            }
            res.status(200).json({ mensaje: 'Conductor eliminado exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al eliminar el conductor', detalle: error.message });
        }
    }
};

module.exports = conductorController;