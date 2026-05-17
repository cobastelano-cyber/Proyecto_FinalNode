const express = require('express');
const router = express.Router();
const db = require('../config/db');
const authMiddleware = require('../middleware/authMiddleware');

// Proteger todas las rutas de este archivo con el middleware JWT
router.use(authMiddleware);

// 1. ALTA: Agregar un nuevo empleado (POST /api/empleados)
router.post('/', async (req, res) => {
    const { nombre, apellidos, telefono, correo, direccion } = req.body;
    try {
        await db.query(
            'INSERT INTO empleados (nombre, apellidos, telefono, correo, direccion) VALUES (?, ?, ?, ?, ?)',
            [nombre, apellidos, telefono, correo, direccion]
        );
        res.status(201).json({ mensaje: "Empleado agregado con éxito" });
    } catch (error) {
        res.status(500).json({ error: "Error al agregar empleado" });
    }
});

// 2. CONSULTA GENERAL Y BÚSQUEDA: (GET /api/empleados o /api/empleados?nombre=Juan)
router.get('/', async (req, res) => {
    const { nombre } = req.query;
    try {
        if (nombre) {
            const [rows] = await db.query('SELECT * FROM empleados WHERE nombre LIKE ?', [`%${nombre}%`]);
            return res.json(rows);
        }
        const [rows] = await db.query('SELECT * FROM empleados');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener empleados" });
    }
});

// 3. CAMBIO / MODIFICAR: (PUT /api/empleados/:id)
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { nombre, apellidos, telefono, correo, direccion } = req.body;
    try {
        await db.query(
            'UPDATE empleados SET nombre=?, apellidos=?, telefono=?, correo=?, direccion=? WHERE id=?',
            [nombre, apellidos, telefono, correo, direccion, id]
        );
        res.json({ mensaje: "Empleado actualizado con éxito" });
    } catch (error) {
        res.status(500).json({ error: "Error al actualizar empleado" });
    }
});

// 4. BAJA / ELIMINAR: (DELETE /api/empleados/:id)
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM empleados WHERE id = ?', [id]);
        res.json({ mensaje: "Empleado eliminado con éxito" });
    } catch (error) {
        res.status(500).json({ error: "Error al eliminar empleado" });
    }
});

module.exports = router;