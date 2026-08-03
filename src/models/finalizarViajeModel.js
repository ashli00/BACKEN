const db = require('../config/db');

const finalizarViajeModel = {
    obtenerTodos: async () => {
        const [rows] = await db.query('SELECT * FROM finalizar_viaje');
        return rows;
    },

    obtenerPorId: async (id) => {
        const [rows] = await db.query('SELECT * FROM finalizar_viaje WHERE id_finalizacion = ?', [id]);
        return rows[0];
    },

    crear: async (data) => {
        const { id_solicitud, pago } = data; // Cambiado de id_viaje a id_solicitud
        const [resultado] = await db.query(
            'INSERT INTO finalizar_viaje (id_solicitud, pago) VALUES (?, ?)',
            [id_solicitud, pago]
        );
        return resultado;
    },

    actualizar: async (id, data) => {
        const { id_solicitud, pago } = data;
        const [resultado] = await db.query(
            'UPDATE finalizar_viaje SET id_solicitud = ?, pago = ? WHERE id_finalizacion = ?',
            [id_solicitud, pago, id]
        );
        return resultado;
    },

    eliminar: async (id) => {
        const [resultado] = await db.query('DELETE FROM finalizar_viaje WHERE id_finalizacion = ?', [id]);
        return resultado;
    }
};

module.exports = finalizarViajeModel;