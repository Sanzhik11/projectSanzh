const express = require('express');
const router = express.Router();
const { addMachine, getMachines } = require('../controllers/machineController');
const authenticateToken = require('../middleware/authMiddleware');

// Жаңа техника қосу (тек авторизацияланған қолданушыларға)
router.post('/', authenticateToken, addMachine);

// Барлық техникаларды алу (ашық маршрут)
router.get('/', getMachines);

module.exports = router;
