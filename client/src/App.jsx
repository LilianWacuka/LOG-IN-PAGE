import { useState } from "react";
import { Link } from 'react-router-dom';
import{ BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import './App.css'
import Register from "./pages/userpage/register";
import Login from "./pages/userpage/login";
import UserDashboard from "./pages/dashboard/userDashboard";
import { AuthProvider } from "./context/authContext";

export default function App(){
  const [count, setCount] = useState(0);

  return(
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />

          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<UserDashboard />} />
          
        </Routes>
      </AuthProvider>
    </Router>
  )
}