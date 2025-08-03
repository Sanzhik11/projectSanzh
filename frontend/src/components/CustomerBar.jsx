import React from "react";
import { Link, useNavigate } from "react-router-dom";

const CustomerBar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div style={{ padding: "10px", backgroundColor: "#f0f0f0" }}>
      <Link to="/">🏠 Басты бет</Link> | {" "}
      {token && (
        <>
          <Link to="/add-machine">➕ Техника қосу</Link> | {" "}
          <Link to="/my-rentals">📄 Менің жалға алғандарым</Link> | {" "}
          <span>{user?.email}</span> | {" "}
          <button onClick={handleLogout}>🚪 Шығу</button>
        </>
      )}
      {!token && (
        <>
          <Link to="/login">🔑 Кіру</Link> | <Link to="/register">📝 Тіркелу</Link>
        </>
      )}
    </div>
  );
};

export default CustomerBar;