const db = require('../DB/db');

// Барлық техникаларды алу
const getMachines = async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM machines');
    res.json(result.rows);
  } catch (err) {
    console.error('Machines fetch error:', err.message);
    res.status(500).json({ message: 'Сервер қатесі' });
  }
};

// Техниканы қосу (jwt тексерілген болуы керек)
const addMachine = async (req, res) => {
  const { name, description, price } = req.body;

  if (!name || !description || !price) {
    return res.status(400).json({ message: 'Барлық өрістер толтырылуы керек' });
  }

  try {
    await db.query(
      'INSERT INTO machines (name, description, price_per_day) VALUES ($1, $2, $3)',
      [name, description, price]
    );
    res.status(201).json({ message: 'Техника сәтті қосылды' });
  } catch (err) {
    console.error('Machine insert error:', err.message);
    res.status(500).json({ message: 'Қосу кезінде қате шықты' });
  }
};

module.exports = {
  getMachines,
  addMachine,
};
