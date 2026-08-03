const solicitudService = require('../services/solicitudService');

const solicitudController = {
    obtenerTodas: async (req, res) => {
        try {
            const solicitudes = await solicitudService.obtenerSolicitudes();
            res.status(200).json(solicitudes);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener las solicitudes', detalle: error.message });
        }
    },

    obtenerPorId: async (req, res) => {
        try {
            const solicitud = await solicitudService.obtenerSolicitudPorId(req.params.id);
            if (!solicitud) {
                return res.status(404).json({ mensaje: 'Solicitud no encontrada' });
            }
            res.status(200).json(solicitud);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener la solicitud', detalle: error.message });
        }
    },

    crear: async (req, res) => {
        try {
            const resultado = await solicitudService.crearSolicitud(req.body);
            res.status(201).json({ mensaje: 'Solicitud creada exitosamente', id: resultado.insertId });
        } catch (error) {
            // 🚀 ESTO TE MOSTRARÁ EL ERROR EXACTO EN LA TERMINAL DE NODE.JS
            console.error("🔥 ERROR DETALLADO EN EL BACKEND:", error.message);
            console.error(error); 
            
            res.status(500).json({ error: 'Error al crear la solicitud', detalle: error.message });
        }
    },

    actualizar: async (req, res) => {
        try {
            const resultado = await solicitudService.actualizarSolicitud(req.params.id, req.body);
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensaje: 'Solicitud no encontrada' });
            }
            res.status(200).json({ mensaje: 'Solicitud actualizada exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al actualizar la solicitud', detalle: error.message });
        }
    },

    eliminar: async (req, res) => {
        try {
            const resultado = await solicitudService.eliminarSolicitud(req.params.id);
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensaje: 'Solicitud no encontrada' });
            }
            res.status(200).json({ mensaje: 'Solicitud eliminada exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al eliminar la solicitud', detalle: error.message });
        }
    },

    obtenerPorPasajero: async (req, res) => {
        try {
            const { id_Pasajero } = req.params;
            const solicitudes = await solicitudService.obtenerSolicitudesPorPasajero(id_Pasajero);
            res.status(200).json(solicitudes);
        } catch (error) {
            console.error("Error al obtener solicitudes del pasajero:", error);
            res.status(500).json({ error: 'Error al obtener las solicitudes', detalle: error.message });
        }
    },

    obtenerMisSolicitudesPasajero: async (req, res) => {
        try {
            const { id_Pasajero } = req.params;
            const solicitudes = await solicitudService.obtenerMisSolicitudesPasajero(id_Pasajero);
            res.status(200).json(solicitudes);
        } catch (error) {
            console.error("Error al obtener mis solicitudes de pasajero:", error);
            res.status(500).json({ error: 'Error al obtener las solicitudes', detalle: error.message });
        }
    }
};

module.exports = solicitudController;