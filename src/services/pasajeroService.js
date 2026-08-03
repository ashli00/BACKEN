const pasajeroModel = require('../models/pasajeroModel');

const pasajeroService = {
    obtenerPasajeros: async () => {
        return await pasajeroModel.obtenerTodos();
    },

    obtenerPasajeroPorId: async (id) => {
        return await pasajeroModel.obtenerPorId(id);
    },

    crearPasajero: async (data) => {
        return await pasajeroModel.crear(data);
    },

    actualizarPasajero: async (id, data) => {
        return await pasajeroModel.actualizar(id, data);
    },

    eliminarPasajero: async (id) => {
        return await pasajeroModel.eliminar(id);
    }
};

module.exports = pasajeroService;