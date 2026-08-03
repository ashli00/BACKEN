const db = require('../config/db');
const vehiculoService = require('../services/vehiculoService');

const vehiculoController = {
    obtenerTodos: async (req, res) => {
        try {
            const vehiculos = await vehiculoService.obtenerVehiculos();
            res.status(200).json(vehiculos);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener los vehículos', detalle: error.message });
        }
    },

    obtenerPorId: async (req, res) => {
        try {
            const vehiculo = await vehiculoService.obtenerVehiculoPorId(req.params.id);
            if (!vehiculo) {
                return res.status(404).json({ mensaje: 'Vehículo no encontrado' });
            }
            res.status(200).json(vehiculo);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener el vehículo', detalle: error.message });
        }
    },

    crear: async (req, res) => {
        try {
            const resultado = await vehiculoService.crearVehiculo(req.body);
            res.status(201).json({ mensaje: 'Vehículo creado exitosamente', id: resultado.insertId });
        } catch (error) {
            res.status(500).json({ error: 'Error al crear el vehículo', detalle: error.message });
        }
    },

    actualizar: async (req, res) => {
        try {
            const resultado = await vehiculoService.actualizarVehiculo(req.params.id, req.body);
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensaje: 'Vehículo no encontrado' });
            }
            res.status(200).json({ mensaje: 'Vehículo actualizado exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al actualizar el vehículo', detalle: error.message });
        }
    },

    eliminar: async (req, res) => {
        try {
            const resultado = await vehiculoService.eliminarVehiculo(req.params.id);
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensaje: 'Vehículo no encontrado' });
            }
            res.status(200).json({ mensaje: 'Vehículo eliminado exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al eliminar el vehículo', detalle: error.message });
        }
    },

    // Nueva función para actualizar perfil y vehículo simultáneamente
    actualizarPerfilCompleto: async (req, res) => {
        try {
            const resultado = await vehiculoService.actualizarPerfilCompleto(req.params.id, req.body);
            res.status(200).json(resultado);
        } catch (error) {
            res.status(500).json({ error: 'Error al actualizar el perfil y vehículo', detalle: error.message });
        }
    }
};

module.exports = vehiculoController;