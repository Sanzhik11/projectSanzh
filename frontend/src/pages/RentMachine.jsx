import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const RentMachine = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [machine, setMachine] = useState(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    // email-ды localStorage-дан алу
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const userObj = JSON.parse(storedUser);
        if (userObj && userObj.email) {
          setEmail(userObj.email);
        }
      }
    } catch (err) {
      console.error("Email алу қатесі:", err);
    }


    const fetchMachine = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/machinery`);
        console.log("id:", id);
        const found = res.data.find((m) => String(m.id) === String(id));
        if (found) {
          setMachine(found);
        } else {
          console.error("Машина табылмады");
        }
      } catch (err) {
        console.error("Техника жүктеу қатесі:", err.message);
      }
    };
    fetchMachine();
  }, [id]);

const handleRent = async () => {
  if (!startDate || !endDate) {
    alert("Күндерді толтырыңыз");
    return;
  }
  if (!machine || !machine.name) {
    alert("Машина деректері табылмады!");
    console.error("machine:", machine);
    return;
  }
  try {
    await axios.post("http://localhost:3000/api/rentals", {
      email,
      machineName: machine.name,
      startDate,
      endDate,
    });
        console.log({
        email,
        machineName: machine.name,
        startDate,
        endDate,})
    alert("Техника жалға алынды!");
    navigate("/myrentals");
  } catch (err) {
    console.error("Жалға алу қатесі:", err);
    alert("Қате шықты, сервер логын тексеріңіз");
  }
};

  if (!machine) return <div>Жүктелуде...</div>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-green-100 pt-24">
      <div className="max-w-lg w-full bg-white p-6 sm:p-10 rounded-tl-[3.5rem] rounded-br-[3.5rem] rounded-tr-xl rounded-bl-xl shadow-2xl border-4 border-blue-300 relative overflow-hidden">
        {/* Сол жақ жоғарғы бұрыштағы сәндік элемент */}
        <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-blue-400 to-green-300 rounded-tl-[3.5rem] shadow-lg z-0"></div>
        {/* Оң жақ төменгі бұрыштағы сәндік элемент */}
        <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tr from-green-400 to-blue-300 rounded-br-[3.5rem] shadow-lg z-0"></div>
        <div className="relative z-10">
          <h2 className="text-4xl font-extrabold mb-6 text-center text-blue-700 drop-shadow-lg tracking-wide">{machine.name}</h2>
          <p className="mb-6 text-gray-700 text-center italic text-lg">{machine.description}</p>

          <form className="space-y-8">
            <div>
              <label className="block mb-2 text-blue-700 font-semibold text-lg">Басталу күні</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full border-2 border-blue-300 px-5 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition text-lg"
              />
            </div>
            <div>
              <label className="block mb-2 text-blue-700 font-semibold text-lg">Аяқталу күні</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full border-2 border-blue-300 px-5 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition text-lg"
              />
            </div>
            <button
              type="button"
              onClick={handleRent}
              className="w-full bg-gradient-to-r from-blue-500 to-green-400 text-white py-4 px-4 rounded-2xl font-bold text-xl shadow-lg hover:scale-105 hover:from-blue-600 hover:to-green-500 transition duration-200"
            >
              Жалға алу
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RentMachine;
