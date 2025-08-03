import React, { useState } from 'react';
import axios from 'axios';

const AddMachine = () => {
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    type: '',
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Авторизация керек!');
        return;
      }

      const response = await axios.post('http://localhost:3000/api/machines', form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMessage('Техника сәтті қосылды!');
      setError('');
      setForm({ name: '', description: '', price: '', type: '' });
    } catch (err) {
      setError('Қате: серверге қосылу мүмкін емес.');
      console.log(err);
      setMessage('');
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-gradient-to-br from-blue-50 to-green-100 p-8 rounded-3xl shadow-2xl mt-10 border border-green-200">
      <h2 className="text-3xl font-bold mb-6 text-center text-green-700 drop-shadow">Техника қосу</h2>

      {message && (
        <div className="mb-4 px-4 py-2 rounded-lg bg-green-100 text-green-800 border border-green-300 shadow">
          {message}
        </div>
      )}
      {error && (
        <div className="mb-4 px-4 py-2 rounded-lg bg-red-100 text-red-800 border border-red-300 shadow">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block mb-1 text-green-700 font-semibold">Атауы</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Атауы"
            required
            className="w-full border-2 border-green-300 px-4 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 transition"
          />
        </div>
        <div>
          <label className="block mb-1 text-green-700 font-semibold">Сипаттамасы</label>
          <input
            type="text"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Сипаттамасы"
            required
            className="w-full border-2 border-green-300 px-4 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 transition"
          />
        </div>
        <div>
          <label className="block mb-1 text-green-700 font-semibold">Бағасы</label>
          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            placeholder="Бағасы"
            required
            className="w-full border-2 border-green-300 px-4 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 transition"
          />
        </div>
        <div>
          <label className="block mb-1 text-green-700 font-semibold">Түрі (мысалы: құрылыс)</label>
          <input
            type="text"
            name="type"
            value={form.type}
            onChange={handleChange}
            placeholder="Түрі (мысалы: құрылыс)"
            required
            className="w-full border-2 border-green-300 px-4 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 transition"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-green-500 to-blue-400 text-white py-3 px-4 rounded-xl font-bold text-lg shadow hover:scale-105 hover:from-green-600 hover:to-blue-500 transition"
        >
          Қосу
        </button>
      </form>
    </div>
  );
};

export default AddMachine;
