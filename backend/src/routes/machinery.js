const express = require('express');
const pool = require('../DB/db');
const router = express.Router();

// Барлық техникаларды алу
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM machines');
    res.json(result.rows);
    console.log('✅ Барлық техникалар сәтті алынды', result.rows);
  } catch (err) {
    console.error('Машиналарды алу қатесі:', err.message);
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});

// Жаңа техника қосу
router.post('/', async (req, res) => {
  const { name, type, description, price_per_day } = req.body;

  if (!name || !type || !price_per_day) {
    return res.status(400).json({ message: 'Аты, түрі және бағасы міндетті' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO machines (name, type, description, price_per_day)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [name, type, description || '', price_per_day]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('❌ Қосу қатесі:', err.message);
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});


router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('SELECT * FROM machinery WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Техника табылмады' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('❌ Алу қатесі:', err.message);
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});


router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, type, description, price_per_day } = req.body;

  try {
    const result = await pool.query(
      `UPDATE machinery
       SET name = $1, type = $2, description = $3, price_per_day = $4
       WHERE id = $5
       RETURNING *`,
      [name, type, description, price_per_day, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Техника табылмады' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error('❌ Жаңарту қатесі:', err.message);
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});

// Техниканы жою
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query('DELETE FROM machines WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Техника табылмады' });
    }

    res.json({ message: 'Техника сәтті жойылды' });
  } catch (err) {
    console.error('❌ Жою қатесі:', err.message);
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});

module.exports = router;
