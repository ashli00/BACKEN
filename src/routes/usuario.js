const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Obtener todos los usuarios
// Registro de usuario y vehículo (si es conductor) - ¡Con foto de perfil incluida!
router.post('/', async (req, res) => {
    try {
        const { 
            matricula, nombre, apellido_paterno, apellido_materno, 
            correo, contrasena, telefono, fecha_nacimiento, fotoPerfil, foto_perfil, id_tipo,
            numero_de_licencia, 
            marca, modelo, anio, placas, color, capacidad 
        } = req.body;

        // Unificamos por compatibilidad si viene con otro nombre
        const imagenFinal = fotoPerfil || foto_perfil;

        const [resultadoUsuario] = await db.query(
            `INSERT INTO usuario 
            (matricula, nombre, apellido_paterno, apellido_materno, correo, contrasena, telefono, fecha_de_nacimiento, fotoPerfil, id_tipo) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [matricula, nombre, apellido_paterno, apellido_materno, correo, contrasena, telefono, fecha_nacimiento, imagenFinal, id_tipo]
        );

        const id_usuario_creado = resultadoUsuario.insertId;

        if (String(id_tipo) === '2') {
            const [resultadoConductor] = await db.query(
                `INSERT INTO conductor (id_usuario, numero_de_licencia) VALUES (?, ?)`,
                [id_usuario_creado, numero_de_licencia || 'LIC-PENDIENTE']
            );
            
            const id_conductor_creado = resultadoConductor.insertId;

            if (marca && modelo && placas) {
                await db.query(
                    `INSERT INTO vehiculo (marca, modelo, anio, placas, color, capacidad, id_conductor) 
                    VALUES (?, ?, ?, ?, ?, ?, ?)`,
                    [marca, modelo, anio, placas, color, capacidad || 4, id_conductor_creado]
                );
            }
        }

        res.status(201).json({ 
            id: id_usuario_creado, 
            mensaje: '¡Usuario y vehículo registrados exitosamente!',
            fotoPerfil: imagenFinal 
        });
    } catch (error) {
        console.error("🔥 ERROR DETALLADO EN MYSQL:", error);
        res.status(500).json({ error: 'Error al registrar usuario', detalle: error.message });
    }
});
// Actualizar usuario parcialmente sin borrar datos existentes (PATCH)
router.patch('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const campos = req.body;
        
        const keys = Object.keys(campos);
        if (keys.length === 0) {
            return res.status(400).json({ error: 'No hay datos para actualizar' });
        }

        const setQuery = keys.map(key => `${key} = ?`).join(', ');
        const values = [...Object.values(campos), id];

        await db.query(`UPDATE usuario SET ${setQuery} WHERE id_usuario = ?`, values);
        
        res.status(200).json({ mensaje: 'Perfil actualizado correctamente sin perder información' });
    } catch (error) {
        res.status(500).json({ error: 'Error al actualizar perfil', detalle: error.message });
    }
});
// Iniciar sesión
router.post('/login', async (req, res) => {
    try {
        const { correo, contrasena } = req.body;

        if (!correo || !contrasena) {
            return res.status(400).json({ mensaje: 'Faltan datos obligatorios (correo y contraseña)' });
        }

        const [usuarios] = await db.query(
            'SELECT * FROM usuario WHERE correo = ? AND contrasena = ?',
            [correo, contrasena]
        );

        if (usuarios.length === 0) {
            return res.status(401).json({ mensaje: 'Correo o contraseña incorrectos, o error de conexión con la base de datos.' });
        }

        // Si el usuario existe, devolvemos sus datos
        res.status(200).json(usuarios[0]);
    } catch (error) {
        console.error("🔥 Error en login:", error);
        res.status(500).json({ error: 'Error en el servidor al iniciar sesión', detalle: error.message });
    }
});

// Actualizar un usuario existente por su ID numérico
// Actualizar un usuario existente por su ID numérico
router.put('/:id', async (req, res) => {
  const { id } = req.params; // Aquí se captura el id de la URL
  const { 
    nombre, 
    apellido_paterno, 
    apellido_materno, 
    telefono, 
    id_tipo, 
    idTipo,
    fotoPerfil, 
    foto_perfil 
  } = req.body;

  // Unificamos por compatibilidad
  const tipoFinal = id_tipo !== undefined ? id_tipo : idTipo;
  const imagenFinal = fotoPerfil || foto_perfil;

  try {
    const [resultado] = await db.query(
      `UPDATE usuario 
       SET nombre = ?, 
           apellido_paterno = ?, 
           apellido_materno = ?, 
           telefono = ?, 
           id_tipo = ?, 
           fotoPerfil = ? 
       WHERE id_usuario = ?`,
      [nombre, apellido_paterno, apellido_materno, telefono, tipoFinal, imagenFinal, id] 
      // ^^^^^ Se usa la variable 'id' que viene de req.params
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json({ 
      mensaje: '¡Usuario actualizado con éxito!',
      fotoPerfil: imagenFinal,
      foto_perfil: imagenFinal
    });
  } catch (error) {
    console.error("Error al actualizar usuario:", error);
    res.status(500).json({ error: 'Error al actualizar el usuario', detalle: error.message });
  }
});
module.exports = router;