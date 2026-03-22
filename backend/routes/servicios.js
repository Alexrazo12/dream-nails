const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// GET /api/servicios (público)
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM servicios WHERE activo = TRUE ORDER BY orden ASC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/servicios (admin)
router.post('/', auth, async (req, res) => {
  const { nombre, descripcion, precio_desde, duracion_min, orden } = req.body;
  if (!nombre || !precio_desde) return res.status(400).json({ error: 'Nombre y precio requeridos' });
  try {
    const [r] = await db.query(
      'INSERT INTO servicios (nombre, descripcion, precio_desde, duracion_min, orden) VALUES (?,?,?,?,?)',
      [nombre, descripcion || '', precio_desde, duracion_min || 60, orden || 0]
    );
    res.status(201).json({ id: r.insertId, message: 'Servicio creado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/servicios/:id (admin)
router.put('/:id', auth, async (req, res) => {
  const { nombre, descripcion, precio_desde, duracion_min, activo, orden } = req.body;
  try {
    await db.query(
      'UPDATE servicios SET nombre=?, descripcion=?, precio_desde=?, duracion_min=?, activo=?, orden=? WHERE id=?',
      [nombre, descripcion, precio_desde, duracion_min, activo, orden, req.params.id]
    );
    res.json({ message: 'Servicio actualizado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/servicios/:id (admin)
router.delete('/:id', auth, async (req, res) => {
  try {
    await db.query('UPDATE servicios SET activo = FALSE WHERE id = ?', [req.params.id]);
    res.json({ message: 'Servicio desactivado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
