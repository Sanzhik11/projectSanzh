import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/login';
import Register from './pages/register';
import MachineList from './pages/MachineList';
import AddMachine from './pages/AddMachine';
import RentMachine from './pages/RentMachine';
import MyRentals from './pages/MyRentals';
import ProtectedRoute from './components/ProtectedRoute';
import CustomerBar from './components/CustomerBar';

function App() {
  return (
    <Router>
      <CustomerBar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<ProtectedRoute><MachineList /></ProtectedRoute>} />
        <Route path="/add-machine" element={<ProtectedRoute><AddMachine /></ProtectedRoute>} />
        <Route path="/rent/:id" element={<ProtectedRoute><RentMachine /></ProtectedRoute>} />
        <Route path="/my-rentals" element={<ProtectedRoute><MyRentals /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}

export default App;