const db = require('../config/db');

const solicitudService = {
    obtenerSolicitudes: async () => {
        const [rows] = await db.query('SELECT * FROM solicitudes');
        return rows;
    },

    obtenerSolicitudPorId: async (id) => {
        const [rows] = await db.query('SELECT * FROM solicitudes WHERE id_solicitud = ?', [id]);
        return rows[0];
    },

    crearSolicitud: async (data) => {
        const { id_viaje, id_pasajero } = data;
        const [result] = await db.query(
            'INSERT INTO solicitudes (id_viaje, id_pasajero) VALUES (?, ?)',
            [id_viaje, id_pasajero]
        );
        return result;
    },

    actualizarSolicitud: async (id, data) => {
        const { estado } = data;
        const [result] = await db.query(
            'UPDATE solicitudes SET estado = ? WHERE id_solicitud = ?',
            [estado, id]
        );
        return result;
    },

    eliminarSolicitud: async (id) => {
        const [result] = await db.query('DELETE FROM solicitudes WHERE id_solicitud = ?', [id]);
        return result;
    },

    obtenerSolicitudesPorPasajero: async (idPasajero) => {
        const [rows] = await db.query('SELECT * FROM solicitudes WHERE id_pasajero = ?', [idPasajero]);
        return rows;
    },

    obtenerMisSolicitudesPasajero: async (idUsuario) => {
        const query = `
          SELECT 
            s.id_solicitud AS idSolicitud,
            s.id_viaje AS idViaje,
            s.estado,
            v.origen,
            v.destino,
            v.fecha_y_hora AS hora,
            v.precio,
            u.nombre AS nombre_conductor
          FROM solicitudes s
          JOIN pasajero p ON s.id_pasajero = p.id_pasajero
          JOIN viaje v ON s.id_viaje = v.id_viaje
          JOIN conductor c ON v.id_conductor = c.id_conductor
          JOIN usuario u ON c.id_usuario = u.id_usuario
          WHERE p.id_usuario = ?
        `;
        const [filas] = await db.query(query, [idUsuario]);
        return filas;
    },

    // 🚀 La función del conductor integrada correctamente DENTRO del objeto:
    obtenerSolicitudesPorConductor: async (idUsuarioConductor) => {
        const query = `
          SELECT 
            s.id_solicitud,
            s.id_viaje,
            s.estado,
            u.nombre AS nombre_pasajero,
            v.origen,
            v.destino,
            v.fecha_y_hora
          FROM solicitudes s
          JOIN viaje v ON s.id_viaje = v.id_viaje
          JOIN conductor c ON v.id_conductor = c.id_conductor
          JOIN pasajero p ON s.id_pasajero = p.id_pasajero
          JOIN usuario u ON p.id_usuario = u.id_usuario
          WHERE c.id_usuario = ?
        `;
        const [filas] = await db.query(query, [idUsuarioConductor]);
        return filas;
    }
};

module.exports = solicitudService;