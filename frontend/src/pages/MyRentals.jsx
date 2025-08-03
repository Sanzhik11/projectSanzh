import React, { useEffect, useState } from 'react';
import axios from 'axios';

const MyRentals = () => {
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRentals = async () => {
      const user = JSON.parse(localStorage.getItem('user'));
      const token = localStorage.getItem('token');

      if (!user || !token) {
        setError('Кіру қажет!');
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(
          `http://localhost:3000/api/rentals?email=${user.email}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setRentals(response.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError('Қате: жалға алынған техникаларды жүктеу мүмкін болмады.');
        setLoading(false);
      }
    };

    fetchRentals();
  }, []);

  if (loading) return <div className="p-4">Жүктелуде...</div>;
  if (error) return <div className="p-4 text-red-600 bg-red-100 border border-red-300 rounded-xl shadow text-center mt-10 max-w-lg mx-auto">{error}</div>;

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-br from-green-50 to-blue-100 py-10">
      <div className="max-w-3xl w-full mx-auto bg-white p-10 rounded-3xl shadow-2xl border border-green-200">
        <h2 className="text-4xl font-extrabold mb-8 text-center text-green-700 drop-shadow-lg tracking-wide">Менің жалға алғандарым</h2>
        {rentals.length === 0 ? (
          <p className="text-center text-gray-600 text-lg">Сіз әлі техника жалдаған жоқсыз.</p>
        ) : (
          <ul className="space-y-6">
            {rentals.map((rental, index) => (
              <li key={index} className="bg-gradient-to-r from-blue-50 to-green-100 border-2 border-green-200 p-6 rounded-2xl shadow-xl flex flex-col gap-2 hover:shadow-2xl transition duration-200">
                <p className="text-lg"><span className="font-bold text-blue-700">Техника:</span> {rental.machinename}</p>
                <p><span className="font-bold text-green-700">Басталуы:</span> {new Date(rental.startdate).toLocaleDateString()}</p>
                <p><span className="font-bold text-green-700">Аяқталуы:</span> {new Date(rental.enddate).toLocaleDateString()}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default MyRentals;
