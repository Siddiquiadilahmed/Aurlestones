import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Footer from './components/Footer';
import Home from './pages/Home';
import AboutUs from "./pages/Aboutus";
import Gemstone from './pages/Gemstone';
import Calculator from './pages/Calculator';
import Bracelets from './pages/Bracelets';
import Rudraksha from './pages/Rudraksha';
import LoginForm from './pages/LoginForm';
import RegisterForm from './pages/RegisterForm';
import Search from './pages/Search';
import Cart from './pages/Cart';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';

// PrivateRoute for protected routes
const PrivateRoute = ({ children, role }) => {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  if (!token) return <Navigate to="/login" />;        // Not logged in
  if (role && role !== userRole) return <Navigate to="/login" />;  // Wrong role

  return children;
};


function App() {
  const [role, setRole] = useState(null);

  useEffect(() => {
    const storedRole = localStorage.getItem('role');
    if (storedRole) setRole(storedRole);
  }, []);

  return (
    <>
      <div className="heading-bar">
        <div className="heading-left">
          <p>Call : 881177996600</p>
        </div>
        <div className="heading-right">
          <p>Get Pan India Delivery</p>
        </div>
      </div>

      <div className="marquee">
        <marquee 
          behavior="scroll" 
          direction="left" 
          scrollamount="3"
          onMouseOver={(e) => e.target.stop()} 
          onMouseOut={(e) => e.target.start()}
        >
          To know your right Gemstone 
          <a href="https://example.com" target="_blank" rel="noopener noreferrer"> "Click Here"</a> 
          All our Products are 100% Certified and Energised. &nbsp;&nbsp; | &nbsp;&nbsp;
        </marquee>
      </div>

      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/gemstone" element={<Gemstone />} />
          <Route path="/rudraksha" element={<Rudraksha />} />
          <Route path="/bracelets" element={<Bracelets />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/search" element={<Search />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/admindashboard" element={<AdminDashboard />} />
          <Route path="/userdashboard" element={<UserDashboard />} />

          {/* Auth Routes */}
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/login" element={<LoginForm />} />

          {/* Admin Dashboard */}
          <Route path="/admin/dashboard" element={
  <PrivateRoute role="ADMIN">
    <AdminDashboard />
  </PrivateRoute>
} />

// User dashboard
<Route path="/user/dashboard" element={
  <PrivateRoute role="USER">
    <UserDashboard />
  </PrivateRoute>
} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
