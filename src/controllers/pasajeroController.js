const pasajeroService = require('../services/pasajeroService');

const pasajeroController = {
    obtenerTodos: async (req, res) => {
        try {
            const pasajeros = await pasajeroService.obtenerPasajeros();
            res.status(200).json(pasajeros);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener los pasajeros', detalle: error.message });
        }
    },

    obtenerPorId: async (req, res) => {
        try {
            const pasajero = await pasajeroService.obtenerPasajeroPorId(req.params.id);
            if (!pasajero) {
                return res.status(404).json({ mensaje: 'Pasajero no encontrado' });
            }
            res.status(200).json(pasajero);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener el pasajero', detalle: error.message });
        }
    },

    crear: async (req, res) => {
        try {
            const resultado = await pasajeroService.crearPasajero(req.body);
            res.status(201).json({ mensaje: 'Pasajero creado exitosamente', id: resultado.insertId });
        } catch (error) {
            res.status(500).json({ error: 'Error al crear el pasajero', detalle: error.message });
        }
    },

    actualizar: async (req, res) => {
        try {
            const resultado = await pasajeroService.actualizarPasajero(req.params.id, req.body);
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensaje: 'Pasajero no encontrado' });
            }
            res.status(200).json({ mensaje: 'Pasajero actualizado exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al actualizar el pasajero', detalle: error.message });
        }
    },

    eliminar: async (req, res) => {
        try {
            const resultado = await pasajeroService.eliminarPasajero(req.params.id);
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensaje: 'Pasajero no encontrado' });
            }
            res.status(200).json({ mensaje: 'Pasajero eliminado exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al eliminar el pasajero', detalle: error.message });
        }
    }
};

module.exports = pasajeroController;