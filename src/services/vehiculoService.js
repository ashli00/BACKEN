const db = require('../config/db');

const vehiculoService = {
    obtenerVehiculos: async () => {
        const [rows] = await db.query('SELECT * FROM vehiculo');
        return rows;
    },

    obtenerVehiculoPorId: async (id) => {
        const [rows] = await db.query('SELECT * FROM vehiculo WHERE id_vehiculo = ?', [id]);
        return rows[0];
    },

    crearVehiculo: async (datos) => {
        const { marca, modelo, anio, placas, color, capacidad, id_conductor } = datos;
        const [resultado] = await db.query(
            'INSERT INTO vehiculo (marca, modelo, anio, placas, color, capacidad, id_conductor) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [marca, modelo, anio, placas, color, capacidad, id_conductor]
        );
        return resultado;
    },

    actualizarVehiculo: async (id, datos) => {
        const { marca, modelo, anio, placas, color, capacidad } = datos;
        const [resultado] = await db.query(
            'UPDATE vehiculo SET marca = ?, modelo = ?, anio = ?, placas = ?, color = ?, capacidad = ? WHERE id_vehiculo = ?',
            [marca, modelo, anio, placas, color, capacidad, id]
        );
        return resultado;
    },

    eliminarVehiculo: async (id) => {
        const [resultado] = await db.query('DELETE FROM vehiculo WHERE id_vehiculo = ?', [id]);
        return resultado;
    },

    actualizarPerfilCompleto: async (idUsuario, datos) => {
        const { 
            nombre, 
            apellido_paterno, 
            apellido_materno, 
            telefono, 
            fotoPerfil,
            licencia, 
            placas, 
            marca, marca_auto, 
            modelo, modelo_auto, 
            anio, anio_auto, 
            color, color_auto, 
            capacidad, capacidad_auto 
        } = datos;

        // Mapeamos variables por si vienen con nombres distintos del frontend
        const finalMarca = marca || marca_auto;
        const finalModelo = modelo || modelo_auto;
        const finalAnio = anio || anio_auto;
        const finalColor = color || color_auto;
        const finalCapacidad = capacidad || capacidad_auto;

        // 1. Actualizar los datos personales en la tabla 'usuario' (sin coma extra al final)
        await db.query(`
            UPDATE usuario SET 
                nombre = ?, 
                apellido_paterno = ?, 
                apellido_materno = ?, 
                telefono = ?, 
                fotoPerfil = ?
            WHERE id_usuario = ?
        `, [nombre, apellido_paterno, apellido_materno, telefono, fotoPerfil, idUsuario]);

        // 2. Actualizar el número de licencia en la tabla 'conductor' vinculada al usuario
        if (licencia) {
            await db.query(`
                UPDATE conductor SET 
                    numero_de_licencia = ?
                WHERE id_usuario = ?
            `, [licencia, idUsuario]);
        }

        // 3. Buscar el id_conductor real asociado a este usuario para la tabla 'vehiculo'
        const [conductores] = await db.query('SELECT id_conductor FROM conductor WHERE id_usuario = ?', [idUsuario]);
        
        if (conductores.length > 0) {
            const idConductor = conductores[0].id_conductor;

            // Verificar si ya tiene un vehículo registrado
            const [vehiculos] = await db.query('SELECT id_vehiculo FROM vehiculo WHERE id_conductor = ?', [idConductor]);

            if (vehiculos.length > 0) {
                // Actualizar vehículo existente (¡Sin comas extra en la última línea!)
                await db.query(`
                    UPDATE vehiculo SET 
                        marca = ?, 
                        modelo = ?, 
                        anio = ?, 
                        placas = ?, 
                        color = ?, 
                        capacidad = ?
                    WHERE id_conductor = ?
                `, [finalMarca, finalModelo, finalAnio, placas, finalColor, finalCapacidad, idConductor]);
            } else {
                // Insertar nuevo vehículo si no tenía
                await db.query(`
                    INSERT INTO vehiculo (marca, modelo, anio, placas, color, capacidad, id_conductor)
                    VALUES (?, ?, ?, ?, ?, ?, ?)
                `, [finalMarca, finalModelo, finalAnio, placas, finalColor, finalCapacidad, idConductor]);
            }
        }

        return { mensaje: 'Perfil, licencia y vehículo actualizados correctamente' };
    }
};

module.exports = vehiculoService;