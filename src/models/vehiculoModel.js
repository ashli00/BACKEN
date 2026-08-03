const db = require('../config/db');

const vehiculoModel = {
    obtenerTodos: async () => {
        const [rows] = await db.query('SELECT * FROM vehiculo');
        return rows;
    },

    obtenerPorId: async (id) => {
        const [rows] = await db.query('SELECT * FROM vehiculo WHERE id_vehiculo = ?', [id]);
        return rows[0];
    },

    obtenerPorConductorId: async (idConductor) => {
        const [rows] = await db.query('SELECT * FROM vehiculo WHERE id_conductor = ?', [idConductor]);
        return rows[0];
    },

    crear: async (data) => {
        const { marca, modelo, anio, placas, color, capacidad, id_conductor } = data;
        const [resultado] = await db.query(
            'INSERT INTO vehiculo (marca, modelo, anio, placas, color, capacidad, id_conductor) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [marca, modelo, anio, placas, color, capacidad, id_conductor]
        );
        return resultado;
    },

    actualizar: async (id, data) => {
        const { marca, modelo, anio, placas, color, capacidad, id_conductor } = data;
        const [resultado] = await db.query(
            'UPDATE vehiculo SET marca = ?, modelo = ?, anio = ?, placas = ?, color = ?, capacidad = ?, id_conductor = ? WHERE id_vehiculo = ?',
            [marca, modelo, anio, placas, color, capacidad, id_conductor, id]
        );
        return resultado;
    },

    actualizarPorConductor: async (idConductor, data) => {
        const { marca, modelo, anio, placas, color, capacidad } = data;
        const [resultado] = await db.query(
            'UPDATE vehiculo SET marca = ?, modelo = ?, anio = ?, placas = ?, color = ?, capacidad = ? WHERE id_conductor = ?',
            [marca, modelo, anio, placas, color, capacidad, idConductor]
        );
        return resultado;
    },

    eliminar: async (id) => {
        const [resultado] = await db.query('DELETE FROM vehiculo WHERE id_vehiculo = ?', [id]);
        return resultado;
    }
};

module.exports = vehiculoModel;