const viajeService = require('../services/viajeService');

const viajeController = {
    obtenerTodos: async (req, res) => {
        try {
            const viajes = await viajeService.obtenerViajes();
            res.status(200).json(viajes);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener los viajes', detalle: error.message });
        }
    },

    obtenerPorId: async (req, res) => {
        try {
            const viaje = await viajeService.obtenerViajePorId(req.params.id);
            if (!viaje) {
                return res.status(404).json({ mensaje: 'Viaje no encontrado' });
            }
            res.status(200).json(viaje);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener el viaje', detalle: error.message });
        }
    },

    crear: async (req, res) => {
        try {
            const resultado = await viajeService.crearViaje(req.body);
            res.status(201).json({ mensaje: 'Viaje creado exitosamente', id: resultado.insertId });
        } catch (error) {
            res.status(500).json({ error: 'Error al crear el viaje', detalle: error.message });
        }
    },

    actualizar: async (req, res) => {
        try {
            const resultado = await viajeService.actualizarViaje(req.params.id, req.body);
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensaje: 'Viaje no encontrado' });
            }
            res.status(200).json({ mensaje: 'Viaje actualizado exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al actualizar el viaje', detalle: error.message });
        }
    },

    // NUEVO MÉTODO AÑADIDO
    actualizarEstado: async (req, res) => {
        try {
            const { id } = req.params;
            const { id_estado, estado } = req.body;
            
            let nuevoEstado = id_estado;
            if (!nuevoEstado) {
                nuevoEstado = (estado === 'Finalizado' || estado === 3) ? 3 : 1;
            }

            const resultado = await viajeService.actualizarEstado(id, nuevoEstado);
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensaje: 'Viaje no encontrado' });
            }
            res.status(200).json({ mensaje: 'Estado del viaje actualizado exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al actualizar el estado del viaje', detalle: error.message });
        }
    },

    eliminar: async (req, res) => {
        try {
            const resultado = await viajeService.eliminarViaje(req.params.id);
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensaje: 'Viaje no encontrado' });
            }
            res.status(200).json({ mensaje: 'Viaje eliminado exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al eliminar el viaje', detalle: error.message });
        }
    }
};

module.exports = viajeController;