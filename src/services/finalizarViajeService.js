const finalizarViajeModel = require('../models/finalizarViajeModel');
const db = require('../config/db'); // Conexión a la base de datos

const finalizarViajeService = {
    obtenerFinalizaciones: async () => {
        return await finalizarViajeModel.obtenerTodos();
    },

    obtenerFinalizacionPorId: async (id) => {
        return await finalizarViajeModel.obtenerPorId(id);
    },

    crearFinalizacion: async (data) => {
        const { id_solicitud, pago } = data;

        // 1. Inserta el registro en la tabla finalizar_viaje (conectada a solicitudes)
        const resultado = await finalizarViajeModel.crear(data);

        // 2. Actualiza el estado en la tabla solicitudes para que se le muestre al usuario
        await db.query(
            "UPDATE solicitudes SET estado_solicitud = 'Finalizado' WHERE id_solicitud = ?",
            [id_solicitud]
        );

        return resultado;
    },

    actualizarFinalizacion: async (id, data) => {
        return await finalizarViajeModel.actualizar(id, data);
    },

    eliminarFinalizacion: async (id) => {
        return await finalizarViajeModel.eliminar(id);
    }
};

module.exports = finalizarViajeService;