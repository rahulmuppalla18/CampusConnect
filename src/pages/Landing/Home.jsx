import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import logo from "../../assets/MIC_LOGO-300x196.jpg"; 
import collegeBuilding from "../../assets/college_building.jpg"

// ---------------------- HOME PAGE ----------------------
function Home() {
  return (
    <div
      style={{
        backgroundImage: `url(${collegeBuilding})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
        width: "100%",
      }}
    >
      <style>{`
        body, html, #root {
          margin: 0;
          padding: 0;
          height: 100%;
          font-family: Arial, sans-serif;
        }
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(255, 255, 255, 0.9);
          padding: 15px 40px;
          z-index: 1000;
          box-shadow: 0 2px 6px rgba(0,0,0,0.15);
        }
        .college-logo {
          height: 65px;
        }
        .header-center {
          text-align: center;
          flex: 1;
        }
        .college-title,
        .college-name {
          color: #002366;
          margin: 0;
        }
        .college-title {
          font-size: 1.2rem;
          font-weight: 600;
        }
        .college-name {
          font-size: 1.9rem;
          font-weight: 800;
          letter-spacing: 1px;
        }
        .header-right {
          display: flex;
          gap: 15px;
        }
        .header-btn {
          padding: 8px 20px;
          font-size: 1rem;
          font-weight: 600;
          border-radius: 8px;
          border: 2px solid #002366;
          background: #fff;
          color: #002366;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .header-btn.student-btn {
          background: #002366;
          color: #fff;
        }
        .header-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0px 4px 10px rgba(0,0,0,0.2);
        }
        .hero-section {
          margin-top: 100px;
          min-height: calc(100vh - 100px);
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          background: rgba(0,0,0,0.4);
          color: white;
          padding: 40px;
        }
        .hero-content {
          max-width: 800px;
          animation: fadeIn 2s ease;
        }
        .hero-content h1 {
          font-size: 2.5rem;
          margin-bottom: 15px;
        }
        .hero-content p {
          font-size: 1.2rem;
          line-height: 1.6;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .footer {
          background: #002366;
          color: white;
          text-align: center;
          padding: 20px 10px;
          margin-top: auto;
        }
        .footer p {
          margin: 5px 0;
          font-size: 0.9rem;
        }
      `}</style>

      {/* Header */}
      <header className="header">
        <div>
          <img src={logo} alt="College Logo" className="college-logo" />
        </div>
        <div className="header-center">
          <h2 className="college-title">DVR & Dr.HS</h2>
          <h1 className="college-name">MIC COLLEGE OF TECHNOLOGY</h1>
        </div>
        <div className="header-right">
          <Link to="/login">
            <button className="header-btn student-btn">Student</button>
          </Link>
          <Link to="/adminlogin">
            <button className="header-btn admin-btn">Admin</button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to MIC College of Technology</h1>
          <p>
            Empowering students with knowledge, skills, and innovation 
            for a brighter future. Explore resources, student services, 
            and administrative tools right from here.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 MIC College of Technology. All rights reserved.</p>
        <p>
          Address: NH 9, Vijayawada - Hyderabad Highway, Kanchikacherla,
          N.T.R District, Andhra Pradesh 521180 | Contact: office@mictech.ac.in
        </p>
      </footer>
    </div>
  );
}
export default Home;