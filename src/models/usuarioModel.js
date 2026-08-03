const db = require('../config/db');

const usuarioModel = {
    obtenerTodos: async () => {
        const [rows] = await db.query('SELECT * FROM usuario');
        return rows;
    },

    obtenerPorId: async (id) => {
        const [rows] = await db.query('SELECT * FROM usuario WHERE id_usuario = ?', [id]);
        return rows[0];
    },

    crear: async (data) => {
        const { nombre, apellido_paterno, apellido_materno, matricula, correo, contrasena, telefono, fecha_de_nacimiento, id_tipo, fotoPerfil } = data;
        const [resultado] = await db.query(
            'INSERT INTO usuario (nombre, apellido_paterno, apellido_materno, matricula, correo, contrasena, telefono, fecha_de_nacimiento, id_tipo, fotoPerfil) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [nombre, apellido_paterno, apellido_materno, matricula, correo, contrasena, telefono, fecha_de_nacimiento, id_tipo, fotoPerfil]
        );
        return resultado;
    },

    actualizar: async (id, data) => {
        const { 
            nombre, apellido_paterno, apellido_materno, matricula, 
            correo, contrasena, telefono, fecha_de_nacimiento, id_tipo, 
            fotoPerfil, numero_de_licencia, marca, modelo, anio, placas, color, capacidad 
        } = data;

        // 1. Actualizamos los datos generales en la tabla usuario
        const [resultado] = await db.query(
            `UPDATE usuario 
             SET nombre = ?, apellido_paterno = ?, apellido_materno = ?, matricula = ?, correo = ?, contrasena = ?, telefono = ?, fecha_de_nacimiento = ?, id_tipo = ?, fotoPerfil = ? 
             WHERE id_usuario = ?`,
            [nombre, apellido_paterno, apellido_materno, matricula, correo, contrasena, telefono, fecha_de_nacimiento, id_tipo, fotoPerfil, id]
        );

        // 2. Si el usuario es Conductor (id_tipo === 2)
        if (Number(id_tipo) === 2) {
            // Verificamos si ya existe en la tabla conductor
            const [conductorExistente] = await db.query('SELECT * FROM conductor WHERE id_usuario = ?', [id]);

            let id_conductor;

            if (conductorExistente && conductorExistente.length > 0) {
                id_conductor = conductorExistente[0].id_conductor;
                await db.query(
                    `UPDATE conductor SET numero_de_licencia = ? WHERE id_conductor = ?`,
                    [numero_de_licencia, id_conductor]
                );
            } else {
                const [nuevoConductor] = await db.query(
                    `INSERT INTO conductor (id_usuario, numero_de_licencia) VALUES (?, ?)`,
                    [id, numero_de_licencia]
                );
                id_conductor = nuevoConductor.insertId;
            }

            // 3. Gestionamos la tabla vehiculo usando el id_conductor
            const [vehiculoExistente] = await db.query('SELECT * FROM vehiculo WHERE id_conductor = ?', [id_conductor]);

            if (vehiculoExistente && vehiculoExistente.length > 0) {
                await db.query(
                    `UPDATE vehiculo 
                     SET marca = ?, modelo = ?, anio = ?, placas = ?, color = ?, capacidad = ? 
                     WHERE id_conductor = ?`,
                    [marca, modelo, anio, placas, color, capacidad, id_conductor]
                );
            } else {
                await db.query(
                    `INSERT INTO vehiculo (marca, modelo, anio, placas, color, capacidad, id_conductor) 
                     VALUES (?, ?, ?, ?, ?, ?, ?)`,
                    [marca, modelo, anio, placas, color, capacidad, id_conductor]
                );
            }
        }

        return resultado;
    },

    eliminar: async (id) => {
        const [resultado] = await db.query('DELETE FROM usuario WHERE id_usuario = ?', [id]);
        return resultado;
    }
};

module.exports = usuarioModel;