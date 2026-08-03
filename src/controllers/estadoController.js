// Importa tu conexión a la base de datos (ajusta la ruta según dónde tengas tu archivo de conexión, ej. '../config/db')
const db = require('../config/db'); 

// 1. Obtener todos los estados
const obtenerEstados = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM estado');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los estados', error: error.message });
    }
};

// 2. Crear un estado
const crearEstado = async (req, res) => {
    try {
        const { descripcion } = req.body;
        const [resultado] = await db.query('INSERT INTO estado (descripcion) VALUES (?)', [descripcion]);
        res.status(201).json({ mensaje: 'Estado creado con éxito', id: resultado.insertId });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear el estado', error: error.message });
    }
};

// 3. Actualizar un estado
const actualizarEstado = async (req, res) => {
    try {
        const { id } = req.params;
        const { descripcion } = req.body;
        await db.query('UPDATE estado SET descripcion = ? WHERE id_estado = ?', [descripcion, id]);
        res.json({ mensaje: 'Estado actualizado con éxito' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar el estado', error: error.message });
    }
};

// 4. Eliminar un estado
const eliminarEstado = async (req, res) => {
    try {
        const { id } = req.params;
        await db.query('DELETE FROM estado WHERE id_estado = ?', [id]);
        res.json({ mensaje: 'Estado eliminado con éxito' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar el estado', error: error.message });
    }
};

module.exports = {
    obtenerEstados,
    crearEstado,
    actualizarEstado,
    eliminarEstado
};