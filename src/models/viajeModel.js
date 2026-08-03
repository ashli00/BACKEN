const db = require('../config/db');

const viajeModel = {
    obtenerTodos: async () => {
        const [rows] = await db.query('SELECT * FROM viaje');
        return rows;
    },

    obtenerPorId: async (id) => {
        const [rows] = await db.query('SELECT * FROM viaje WHERE id_viaje = ?', [id]);
        return rows[0];
    },

    crear: async (data) => {
        const { origen, destino, fecha_y_hora, precio, lugares_disponibles, id_conductor, id_estado } = data;
        const [resultado] = await db.query(
            'INSERT INTO viaje (origen, destino, fecha_y_hora, precio, lugares_disponibles, id_conductor, id_estado) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [origen, destino, fecha_y_hora, precio, lugares_disponibles, id_conductor, id_estado || 1]
        );
        return resultado;
    },

    actualizar: async (id, data) => {
        const { origen, destino, fecha_y_hora, precio, lugares_disponibles, id_conductor, id_estado } = data;
        const [resultado] = await db.query(
            'UPDATE viaje SET origen = ?, destino = ?, fecha_y_hora = ?, precio = ?, lugares_disponibles = ?, id_conductor = ?, id_estado = ? WHERE id_viaje = ?',
            [origen, destino, fecha_y_hora, precio, lugares_disponibles, id_conductor, id_estado || 1, id]
        );
        return resultado;
    },

    // NUEVO MÉTODO PARA ACTUALIZAR SOLO EL ESTADO
    actualizarEstado: async (id, id_estado) => {
        const [resultado] = await db.query(
            'UPDATE viaje SET id_estado = ? WHERE id_viaje = ?',
            [id_estado, id]
        );
        return resultado;
    },

    eliminar: async (id) => {
        const [resultado] = await db.query('DELETE FROM viaje WHERE id_viaje = ?', [id]);
        return resultado;
    }
};

module.exports = viajeModel;