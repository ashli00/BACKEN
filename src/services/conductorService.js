const conductorModel = require('../models/conductorModel');

const conductorService = {
    obtenerConductores: async () => {
        return await conductorModel.obtenerTodos();
    },

    obtenerConductorPorId: async (id) => {
        return await conductorModel.obtenerPorId(id);
    },

    crearConductor: async (data) => {
        return await conductorModel.crear(data);
    },

    actualizarConductor: async (id, data) => {
        return await conductorModel.actualizar(id, data);
    },

    eliminarConductor: async (id) => {
        return await conductorModel.eliminar(id);
    }
};

module.exports = conductorService;