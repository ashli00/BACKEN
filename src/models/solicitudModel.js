const db = require('../config/db');

const solicitudModel = {
    obtenerTodas: async () => {
        const [rows] = await db.query(`
          SELECT 
            s.id_solicitud, 
            s.id_pasajero, 
            s.id_viaje, 
            v.origen, 
            v.destino, 
            v.fecha_y_hora, 
            v.precio 
          FROM solicitudes s
          JOIN viaje v ON s.id_viaje = v.id_viaje
        `);
        return rows;
    },

    // 🚀 NUEVO MÉTODO: Trae las solicitudes del pasajero con datos del viaje y del conductor
    obtenerPorPasajero: async (idPasajero) => {
        const [rows] = await db.query(`
            SELECT 
                s.id_solicitud,
                s.id_pasajero,
                s.id_viaje,
                s.id_estado,
                s.estado,
                v.origen,
                v.destino,
                v.precio,
                u.nombre AS nombre_conductor,
                u.apellido AS apellido_conductor,
                u.foto_perfil AS foto_perfil_conductor
            FROM solicitudes s
            JOIN viaje v ON s.id_viaje = v.id_viaje
            JOIN conductor c ON v.id_conductor = c.id_conductor
            JOIN usuario u ON c.id_usuario = u.id_usuario
            WHERE s.id_pasajero = ?
        `, [idPasajero]);
        return rows;
    },

    obtenerPorId: async (id) => {
        const [rows] = await db.query('SELECT * FROM solicitudes WHERE id_solicitud = ?', [id]);
        return rows[0];
    },

    crear: async (data) => {
        const { id_viaje, id_pasajero } = data;
        const [resultado] = await db.query(
            'INSERT INTO solicitudes (id_viaje, id_pasajero) VALUES (?, ?)',
            [id_viaje, id_pasajero]
        );
        return resultado;
    },

    actualizar: async (id, data) => {
        const { id_viaje, id_pasajero } = data;
        const [resultado] = await db.query(
            'UPDATE solicitudes SET id_viaje = ?, id_pasajero = ? WHERE id_solicitud = ?',
            [id_viaje, id_pasajero, id]
        );
        return resultado;
    },

    eliminar: async (id) => {
        const [resultado] = await db.query('DELETE FROM solicitudes WHERE id_solicitud = ?', [id]);
        return resultado;
    }
};

module.exports = solicitudModel;