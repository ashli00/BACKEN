const express = require('express');
const router = express.Router();
const solicitudController = require('../controllers/solicitudController');
const db = require('../config/db');

// Ruta única y segura para crear solicitud de asiento (Soporta id_pasajero o id_usuario)
router.post('/', async (req, res) => {
    try {
        let { id_viaje, id_pasajero, id_usuario } = req.body;
        
        // Si no nos pasan directamente el id_pasajero, lo resolvemos mediante el id_usuario
        if (!id_pasajero && id_usuario) {
            const [pasajeroRows] = await db.query(
                `SELECT id_pasajero FROM pasajero WHERE id_usuario = ?`,
                [id_usuario]
            );
            if (pasajeroRows.length > 0) {
                id_pasajero = pasajeroRows[0].id_pasajero;
            } else {
                // Si el usuario aún no tiene un registro en la tabla pasajero, lo creamos automáticamente
                const [nuevoPasajero] = await db.query(
                    `INSERT INTO pasajero (id_usuario) VALUES (?)`,
                    [id_usuario]
                );
                id_pasajero = nuevoPasajero.insertId;
            }
        }

        // Insertamos la solicitud usando id_estado = 1 (Pendiente por defecto)
        const [resultado] = await db.query(
            `INSERT INTO solicitudes (id_viaje, id_pasajero, id_estado) VALUES (?, ?, 1)`,
            [id_viaje, id_pasajero]
        );

        res.status(201).json({ 
            id: resultado.insertId, 
            mensaje: '¡Solicitud guardada con éxito!' 
        });
    } catch (error) {
        res.status(500).json({ error: 'Error al registrar la solicitud', detalle: error.message });
    }
});

// Obtener solicitudes por ID de usuario pasajero con información completa del viaje y conductor
router.get('/pasajero/usuario/:id_usuario', async (req, res) => {
    try {
        const { id_usuario } = req.params;
        const [solicitudes] = await db.query(
            `SELECT s.*, 
                    v.origen, v.destino, v.precio, v.fecha_y_hora,
                    u.nombre AS nombre_conductor, 
                    u.apellido_paterno AS apellido_conductor,
                    u.fotoPerfil AS foto_perfil_conductor
               FROM solicitudes s
               INNER JOIN pasajero p ON s.id_pasajero = p.id_pasajero 
               INNER JOIN viaje v ON s.id_viaje = v.id_viaje
               INNER JOIN conductor c ON v.id_conductor = c.id_conductor
               INNER JOIN usuario u ON c.id_usuario = u.id_usuario
               WHERE p.id_usuario = ?`,
            [id_usuario]
        );
        res.status(200).json(solicitudes);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener solicitudes del pasajero', detalle: error.message });
    }
});

// Obtener solicitudes para el Conductor con el nombre completo y la ruta del viaje
router.get('/conductor/:id_conductor', async (req, res) => {
    try {
        const { id_conductor } = req.params;
        const [solicitudes] = await db.query(
            `SELECT s.*, 
                    u.nombre AS nombre_pasajero, 
                    u.apellido_paterno, 
                    u.apellido_materno,
                    u.fotoPerfil,
                    v.origen, 
                    v.destino, 
                    v.fecha_y_hora 
               FROM solicitudes s
               INNER JOIN viaje v ON s.id_viaje = v.id_viaje
               INNER JOIN pasajero p ON s.id_pasajero = p.id_pasajero
               INNER JOIN usuario u ON p.id_usuario = u.id_usuario
               WHERE v.id_conductor = ?`,
            [id_conductor]
        );
        res.status(200).json(solicitudes);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener solicitudes del conductor', detalle: error.message });
    }
});

// Actualizar estado de solicitud (Aceptar / Rechazar) vía PUT
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { estado, id_estado } = req.body;
        
        let nuevoEstado = id_estado;
        if (!nuevoEstado) {
            nuevoEstado = (estado === 'Aceptada' || estado === 2) ? 2 : 3;
        }

        await db.query('UPDATE solicitudes SET id_estado = ? WHERE id_solicitud = ?', [nuevoEstado, id]);
        
        res.status(200).json({ mensaje: 'Estado de solicitud actualizado correctamente' });
    } catch (error) {
        res.status(500).json({ error: 'Error al actualizar solicitud', detalle: error.message });
    }
});

// Actualizar estado de solicitud vía PATCH para compatibilidad
router.patch('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { estado, id_estado } = req.body;
        
        let nuevoEstado = id_estado;
        if (!nuevoEstado) {
            nuevoEstado = (estado === 'Aceptada' || estado === 2) ? 2 : 3;
        }

        await db.query('UPDATE solicitudes SET id_estado = ? WHERE id_solicitud = ?', [nuevoEstado, id]);
        
        res.status(200).json({ mensaje: 'Estado de solicitud actualizado correctamente' });
    } catch (error) {
        res.status(500).json({ error: 'Error al actualizar solicitud', detalle: error.message });
    }
});

// ➔ NUEVO: Ruta robusta para ELIMINAR UN VIAJE completo (evita errores de llaves foráneas)
router.delete('/viaje/:id_viaje', async (req, res) => {
    try {
        const { id_viaje } = req.params;

        // 1. Primero eliminamos los registros dependientes en finalizar_viaje si existen
        await db.query(
            `DELETE FROM finalizar_viaje WHERE id_solicitud IN (SELECT id_solicitud FROM solicitudes WHERE id_viaje = ?)`,
            [id_viaje]
        ).catch(() => {}); // Ignora si la tabla está vacía o no aplica

        // 2. Eliminamos todas las solicitudes ligadas a este viaje
        await db.query('DELETE FROM solicitudes WHERE id_viaje = ?', [id_viaje]);

        // 3. Finalmente eliminamos el viaje de la base de datos
        const [resultado] = await db.query('DELETE FROM viaje WHERE id_viaje = ?', [id_viaje]);

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ error: 'Viaje no encontrado' });
        }

        res.status(200).json({ mensaje: 'Viaje y sus solicitudes asociadas eliminados correctamente' });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar el viaje', detalle: error.message });
    }
});

// Controladores adicionales específicos y genéricos
router.get('/pasajero/:idPasajero', solicitudController.obtenerPorPasajero);
router.get('/', solicitudController.obtenerTodas);
router.get('/:id', solicitudController.obtenerPorId);
router.delete('/:id', solicitudController.eliminar); // Este borra solicitudes individuales

module.exports = router;