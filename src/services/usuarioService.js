const usuarioModel = require('../models/usuarioModel');

const usuarioService = {
    obtenerUsuarios: async () => {
        return await usuarioModel.obtenerTodos();
    },

    obtenerUsuarioPorId: async (id) => {
        return await usuarioModel.obtenerPorId(id);
    },

    crearUsuario: async (data) => {
        return await usuarioModel.crear(data);
    },

    actualizarUsuario: async (id, data) => {
        return await usuarioModel.actualizar(id, data);
    },

    eliminarUsuario: async (id) => {
        return await usuarioModel.eliminar(id);
    }
};

module.exports = usuarioService;