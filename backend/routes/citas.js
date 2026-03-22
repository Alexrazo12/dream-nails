const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// POST /api/citas - Crear cita (público)
router.post('/', async (req, res) => {
  const { nombre_cliente, telefono, email, servicio_id, fecha, hora, notas } = req.body;
  if (!nombre_cliente || !telefono || !fecha || !hora) {
    return res.status(400).json({ error: 'Nombre, teléfono, fecha y hora son requeridos' });
  }
  try {
    // Verificar disponibilidad
    const [existe] = await db.query(
      'SELECT id FROM citas WHERE fecha = ? AND hora = ? AND estado != "cancelada"',
      [fecha, hora]
    );
    if (existe.length) return res.status(409).json({ error: 'Ese horario ya está ocupado' });

    const [result] = await db.query(
      'INSERT INTO citas (nombre_cliente, telefono, email, servicio_id, fecha, hora, notas) VALUES (?,?,?,?,?,?,?)',
      [nombre_cliente, telefono, email || null, servicio_id || null, fecha, hora, notas || null]
    );
    res.status(201).json({ message: '¡Cita solicitada! Te contactaremos pronto.', id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/citas/disponibilidad?fecha=YYYY-MM-DD (público) — ANTES de rutas con :id
router.get('/disponibilidad', async (req, res) => {
  const { fecha } = req.query;
  if (!fecha) return res.status(400).json({ error: 'Fecha requerida' });
  const horariosBase = ['10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00'];
  try {
    const [ocupadas] = await db.query(
      'SELECT hora FROM citas WHERE fecha = ? AND estado != "cancelada"',
      [fecha]
    );
    const ocupadasStr = ocupadas.map(r => r.hora.slice(0,5));
    const disponibles = horariosBase.filter(h => !ocupadasStr.includes(h));
    res.json({ fecha, disponibles });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/citas - Listar citas (admin)
router.get('/', auth, async (req, res) => {
  const { estado, fecha } = req.query;
  let query = `
    SELECT c.*, s.nombre as servicio_nombre 
    FROM citas c LEFT JOIN servicios s ON c.servicio_id = s.id
    WHERE 1=1
  `;
  const params = [];
  if (estado) { query += ' AND c.estado = ?'; params.push(estado); }
  if (fecha)  { query += ' AND c.fecha = ?';  params.push(fecha); }
  query += ' ORDER BY c.fecha ASC, c.hora ASC';
  try {
    const [rows] = await db.query(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/citas/:id/estado - Cambiar estado (admin)
router.patch('/:id/estado', auth, async (req, res) => {
  const { estado } = req.body;
  const estados = ['pendiente', 'confirmada', 'completada', 'cancelada'];
  if (!estados.includes(estado)) return res.status(400).json({ error: 'Estado inválido' });
  try {
    await db.query('UPDATE citas SET estado = ? WHERE id = ?', [estado, req.params.id]);
    res.json({ message: 'Estado actualizado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/citas/:id (admin)
router.delete('/:id', auth, async (req, res) => {
  try {
    await db.query('DELETE FROM citas WHERE id = ?', [req.params.id]);
    res.json({ message: 'Cita eliminada' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
