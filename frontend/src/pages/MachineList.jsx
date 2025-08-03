import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const MachineList = () => {
  const [machines, setMachines] = useState([]);
  const [error, setError] = useState('');

    const fetchMachines = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/machinery");
        setMachines(res.data); 
      } catch (err) {
        setError('Техникаларды жүктеу сәтсіз аяқталды.');
      }
    };

  useEffect(() => {
    fetchMachines();
  }, []);

  const handleDelete = async (id) => {
    try {
      const response = await axios.delete(`http://localhost:3000/api/machinery/${id}`);
      await fetchMachines(); 
      
    }catch (err) {
      console.log('❌ Техниканы жою қатесі:', err.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-br from-green-50 to-blue-100 py-10">
      <div className="max-w-4xl w-full mx-auto">
        <h2 className="text-4xl font-extrabold mb-8 text-center text-green-700 drop-shadow-lg tracking-wide">Барлық техникалар</h2>
        {error && <div className="mb-4 px-4 py-2 rounded-lg bg-red-100 text-red-800 border border-red-300 shadow text-center">{error}</div>}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {machines && machines.map((machine) => (
            <div key={machine.id} className="bg-white border-2 border-green-200 p-6 rounded-3xl shadow-xl flex flex-col justify-between hover:shadow-2xl transition duration-200">
              <h3 className="text-2xl font-bold text-blue-700 mb-2">{machine.name}</h3>
              <p className="mb-2 text-gray-700 italic">{machine.description}</p>
              <p className="font-bold text-green-700 mb-4 text-lg">{machine.price_per_day} ₸ / күн</p>
              <div className="flex gap-3">
                <Link
                  to={`/rent/${machine.id}`}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-green-400 text-white px-4 py-2 rounded-xl font-bold shadow hover:scale-105 hover:from-blue-600 hover:to-green-500 transition text-center"
                >
                  Жалға алу
                </Link>
                <button
                  onClick={()=>{handleDelete(machine.id)}}
                  className="flex-1 bg-gradient-to-r from-red-400 to-red-600 text-white px-4 py-2 rounded-xl font-bold shadow hover:scale-105 hover:from-red-500 hover:to-red-700 transition text-center"
                >
                  Жою
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MachineList;
