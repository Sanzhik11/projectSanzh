const express = require("express");
const router = express.Router();
const pool = require("../DB/db");

router.post("/", async (req, res) => {
  const { email, machineName, startDate, endDate } = req.body;

  if (!email || !machineName || !startDate || !endDate) {
    return res.status(400).json({ error: "Барлық өрістер толтырылуы қажет" });
  }

  try {
    const rental = await pool.query(
      `INSERT INTO rentals (email, machinename, startdate, enddate)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [email, machineName, startDate, endDate]
    );

    res.status(201).json(rental.rows[0]);
  } catch (err) {
    console.error("Жалға алу қатесі:", err.message);
    res.status(500).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  const { email } = req.query;

  if (!email) {
    return res.status(400).json({ error: "Email параметрі қажет" });
  }

  try {
    const result = await pool.query(
      `SELECT machinename, startdate, enddate
       FROM rentals
       WHERE email = $1
       ORDER BY startdate DESC`,
      [email]
    );

    res.json(result.rows);
  } catch (err) {
    console.error("Жалға алынғандарды алу қатесі:", err.message);
    res.status(500).json({ error: "Жалға алынғандарды жүктеу кезінде қате орын алды" });
  }
});

module.exports = router;
