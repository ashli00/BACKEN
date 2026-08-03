const viajeModel = require('../models/viajeModel');

const viajeService = {
    obtenerViajes: async () => {
        return await viajeModel.obtenerTodos();
    },

    obtenerViajePorId: async (id) => {
        return await viajeModel.obtenerViajePorId(id);
    },

    crearViaje: async (data) => {
        return await viajeModel.crear(data);
    },

    actualizarViaje: async (id, data) => {
        return await viajeModel.actualizar(id, data);
    },

    actualizarEstado: async (id, id_estado) => {
        return await viajeModel.actualizarEstado(id, id_estado);
    },

    eliminarViaje: async (id) => {
        return await viajeModel.eliminar(id);
    }
};

module.exports = viajeService;