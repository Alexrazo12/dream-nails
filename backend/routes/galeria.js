const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('../config/db');
const auth = require('../middleware/auth');

// Configurar almacenamiento local
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '../../frontend/public/uploads');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `nail_${Date.now()}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp/;
    const ok = allowed.test(path.extname(file.originalname).toLowerCase());
    ok ? cb(null, true) : cb(new Error('Solo imágenes JPG/PNG/WEBP'));
  }
});

// GET /api/galeria (público)
router.get('/', async (req, res) => {
  const { categoria } = req.query;
  let query = 'SELECT * FROM galeria WHERE activa = TRUE';
  const params = [];
  if (categoria) { query += ' AND categoria = ?'; params.push(categoria); }
  query += ' ORDER BY destacada DESC, orden ASC, created_at DESC';
  try {
    const [rows] = await db.query(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/galeria (admin - subir foto)
router.post('/', auth, upload.single('imagen'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Imagen requerida' });
  const { titulo, descripcion, categoria, destacada, orden } = req.body;
  const imagen_url = `/uploads/${req.file.filename}`;
  try {
    const [r] = await db.query(
      'INSERT INTO galeria (titulo, descripcion, imagen_url, categoria, destacada, orden) VALUES (?,?,?,?,?,?)',
      [titulo || '', descripcion || '', imagen_url, categoria || 'otros', destacada === 'true', orden || 0]
    );
    res.status(201).json({ id: r.insertId, imagen_url, message: 'Foto subida' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/galeria/:id (admin - editar meta)
router.patch('/:id', auth, async (req, res) => {
  const { titulo, descripcion, categoria, destacada, orden, activa } = req.body;
  try {
    await db.query(
      'UPDATE galeria SET titulo=?, descripcion=?, categoria=?, destacada=?, orden=?, activa=? WHERE id=?',
      [titulo, descripcion, categoria, destacada, orden, activa, req.params.id]
    );
    res.json({ message: 'Actualizado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/galeria/:id (admin)
router.delete('/:id', auth, async (req, res) => {
  try {
    const [[foto]] = await db.query('SELECT imagen_url FROM galeria WHERE id = ?', [req.params.id]);
    if (foto) {
      const filePath = path.join(__dirname, '../../frontend/public', foto.imagen_url);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
    await db.query('DELETE FROM galeria WHERE id = ?', [req.params.id]);
    res.json({ message: 'Foto eliminada' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
