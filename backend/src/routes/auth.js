const express = require('express');
const router = express.Router();
const pool = require('../DB/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const authMiddleware = require('../middleware/authMiddleware');
require('dotenv').config();


router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Барлық өрістер толтырылу қажет' });
  }

  try {

    const existingUser = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (existingUser.rows.length > 0) {
      return res.status(409).json({ message: 'Бұл email бұрын тіркелген' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email',
      [name, email, hashedPassword]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('❌ Тіркелу қатесі:', err.message);
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});

//  КИру
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email және құпия сөз қажет' });
  }

  try {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    const user = result.rows[0];

    if (!user) return res.status(401).json({ message: 'Қате email немесе құпия сөз' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Қате email немесе құпия сөз' });

    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: '1h',
    });

    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email }
    });
  } catch (err) {
    console.error('❌ Кіру қатесі:', err.message);
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});

// 
router.get('/me', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query('SELECT id, name, email FROM users WHERE id = $1', [req.user.id]);
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});


router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, name, email FROM users ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});


router.put('/:id', async (req, res) => {
  const { name, email, password } = req.body;
  const { id } = req.params;

  try {
    let hashedPassword = null;
    if (password) {
      hashedPassword = await bcrypt.hash(password, 10);
    }

    const query = `UPDATE users SET name = $1, email = $2${password ? ', password = $3' : ''} WHERE id = $4 RETURNING id, name, email`;
    const values = password ? [name, email, hashedPassword, id] : [name, email, id];

    const result = await pool.query(query, values);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Пайдаланушы табылмады' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});


router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING id', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Пайдаланушы табылмады' });
    }
    res.json({ message: 'Пайдаланушы жойылды' });
  } catch (err) {
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});

module.exports = router;
