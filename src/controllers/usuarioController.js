const usuarioService = require('../services/usuarioService');

const usuarioController = {
    obtenerTodos: async (req, res) => {
        try {
            const usuarios = await usuarioService.obtenerUsuarios();
            res.status(200).json(usuarios);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener los usuarios', detalle: error.message });
        }
    },

    obtenerPorId: async (req, res) => {
        try {
            const usuario = await usuarioService.obtenerUsuarioPorId(req.params.id);
            if (!usuario) {
                return res.status(404).json({ mensaje: 'Usuario no encontrado' });
            }
            res.status(200).json(usuario);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener el usuario', detalle: error.message });
        }
    },

    crear: async (req, res) => {
        try {
            const resultado = await usuarioService.crearUsuario(req.body);
            res.status(201).json({ mensaje: 'Usuario creado exitosamente', id: resultado.insertId });
        } catch (error) {
            res.status(500).json({ error: 'Error al crear el usuario', detalle: error.message });
        }
    },

    // --- NUEVA FUNCIÓN DE LOGIN ---
login: async (req, res) => {
        try {
            const { correo, contrasena } = req.body;
            const db = require('../config/db'); 

            // Convertimos el correo del frontend a minúsculas y limpiamos espacios de inmediato
            const correoLimpio = correo ? correo.trim().toLowerCase() : '';
            const contrasenaLimpias = contrasena ? contrasena.trim() : '';

            // Búsqueda directa y limpia
            const [usuarios] = await db.query(
                'SELECT * FROM usuario WHERE LOWER(TRIM(correo)) = ? AND TRIM(contrasena) = ?', 
                [correoLimpio, contrasenaLimpias]
            );

            if (usuarios.length === 0) {
                return res.status(401).json({ mensaje: 'Correo o contraseña incorrectos.' });
            }

            res.status(200).json(usuarios[0]);
        } catch (error) {
            res.status(500).json({ error: 'Error al iniciar sesión', detalle: error.message });
        }
    },

    actualizar: async (req, res) => {
        try {
            const resultado = await usuarioService.actualizarUsuario(req.params.id, req.body);
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensaje: 'Usuario no encontrado' });
            }
            res.status(200).json({ mensaje: 'Usuario actualizado exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al actualizar el usuario', detalle: error.message });
        }
    },

    eliminar: async (req, res) => {
        try {
            const resultado = await usuarioService.eliminarUsuario(req.params.id);
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensaje: 'Usuario no encontrado' });
            }
            res.status(200).json({ mensaje: 'Usuario eliminado exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al eliminar el usuario', detalle: error.message });
        }
    }
};

module.exports = usuarioController;