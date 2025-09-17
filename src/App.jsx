import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Landing/Home";
import { Login, Signup, ForgotPassword } from "./pages/Admin/AdminLogin";
import UpcomingEvents from "./pages/Admin/UpcomingEvents";
import Uploads from "./pages/Admin/Uploads";
import { LoginForm, } from "./pages/Student/StudentLogin";
import AuthForm from "./pages/Student/StudentLogin";
import Details from "./pages/Student/Details";
import { Navigate } from "react-router-dom";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/adminlogin" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/upcoming-events" element={<UpcomingEvents />} />
        <Route path="/uploads" element={<Uploads />} />
        <Route path="/" element={<Home />} />
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/studentlogin" element={<AuthForm />} />
        <Route path="/details" element={<Details />} />


        <Route path="*" element={<Home />} /> 
      </Routes>
    </Router>
  );
}

export default App;
