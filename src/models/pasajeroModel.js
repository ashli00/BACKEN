const db = require('../config/db'); // Ajusta la ruta de tu conexión si es necesario

const pasajeroModel = {
    obtenerTodos: async () => {
        const [rows] = await db.query('SELECT * FROM pasajero');
        return rows;
    },

    obtenerPorId: async (id) => {
        const [rows] = await db.query('SELECT * FROM pasajero WHERE id_pasajero = ?', [id]);
        return rows[0];
    },

    crear: async (data) => {
        const { ubicacion_actual, id_usuario } = data;
        // id_pasajero es AUTO_INCREMENT, no se incluye aquí
        const [resultado] = await db.query(
            'INSERT INTO pasajero (ubicacion_actual, id_usuario) VALUES (?, ?)',
            [ubicacion_actual, id_usuario]
        );
        return resultado;
    },

    actualizar: async (id, data) => {
        const { ubicacion_actual, id_usuario } = data;
        const [resultado] = await db.query(
            'UPDATE pasajero SET ubicacion_actual = ?, id_usuario = ? WHERE id_pasajero = ?',
            [ubicacion_actual, id_usuario, id]
        );
        return resultado;
    },

    eliminar: async (id) => {
        const [resultado] = await db.query('DELETE FROM pasajero WHERE id_pasajero = ?', [id]);
        return resultado;
    }
};

module.exports = pasajeroModel;