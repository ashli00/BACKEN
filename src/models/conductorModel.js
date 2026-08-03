const db = require('../config/db');
const conductorModel = {
    obtenerTodos: async () => {
        const [rows] = await db.query('SELECT * FROM conductor');
        return rows;
    },

    obtenerPorId: async (id) => {
        const [rows] = await db.query('SELECT * FROM conductor WHERE id_conductor = ?', [id]);
        return rows[0];
    },

    crear: async (data) => {
        const { numero_de_licencia, id_usuario } = data;
        // id_conductor es AUTO_INCREMENT, no se incluye
        const [resultado] = await db.query(
            'INSERT INTO conductor (numero_de_licencia, id_usuario) VALUES (?, ?)',
            [numero_de_licencia, id_usuario]
        );
        return resultado;
    },

    actualizar: async (id, data) => {
        const { numero_de_licencia, id_usuario } = data;
        const [resultado] = await db.query(
            'UPDATE conductor SET numero_de_licencia = ?, id_usuario = ? WHERE id_conductor = ?',
            [numero_de_licencia, id_usuario, id]
        );
        return resultado;
    },

    eliminar: async (id) => {
        const [resultado] = await db.query('DELETE FROM conductor WHERE id_conductor = ?', [id]);
        return resultado;
    }
};

module.exports = conductorModel;