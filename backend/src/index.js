const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
require('dotenv').config(); 

const pool = require('./DB/db');

const app = express();
const port = process.env.PORT || 3000;

// Ортақ middleware
app.use(express.json());
app.use(cors()); 
app.use(helmet());

// Rate Limiting
const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 минут
  limit: 100,
  message: 'Сіз өте көп сұраныс жасадыңыз!',
  statusCode: 429,
});
app.use(rateLimiter);

// Егер суреттер салсаң — осында тұрады (қазір қолданбаймыз)
app.use(express.static('public'));

// Роуттар
const machineryRoutes = require('./routes/machinery');   // (қаласаң, қолданасың)
const userRoutes = require('./routes/user');
const rentalsRoutes = require('./routes/rentals');
const authRoutes = require('./routes/auth');
const machineRoutes = require('./routes/machines'); // ✅ Тек бір рет, дұрыс жолдан

// Роуттарды қосу
app.use('/api/machinery', machineryRoutes);      // Қолданбасаң, бұл жолды өшіре аласың
app.use('/api/user', userRoutes);
app.use('/api/rentals', rentalsRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/machines', machineRoutes); // 🟢 AddMachine осыны қолданады

// Тесттік маршрут (қаласаң, алып таста)
app.get('/test', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM students'); // Өз кестеңе ауыстыр
    res.json(result.rows);
  } catch (err) {
    console.error('❌ DB қатесі:', err.message);
    res.status(500).json({ message: 'Қате орын алды' });
  }
});

// Серверді іске қосу
app.listen(port, () => {
  console.log(`🚀 Сервер порт ${port} арқылы жұмыс істеуде`);
  console.log(`🔗 http://localhost:${port}`);
});
