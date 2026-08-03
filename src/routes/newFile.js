const db = require('../config/db');
const { router } = require('./solicitud');

// 1. Rutas específicas primero
router.get('/pasajero/usuario/:id_usuario', async (req, res) => {
    try {
        const { id_usuario } = req.params;
        const [solicitudes] = await db.query(
            `SELECT solicitudes.* FROM solicitudes 
     INNER JOIN pasajero ON solicitudes.id_pasajero = pasajero.id_pasajero 
     WHERE pasajero.id_usuario = ?`,
            [id_usuario]
        );
    }
    finally {
    }
}
);
