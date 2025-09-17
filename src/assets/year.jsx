import React from "react";
import logo from "../MIC_LOGO-300x196.png";
import year1 from "./year1.jpg";
import year2 from "./year2.jpg";
import year3 from "./year3.jpg";
import year4 from "./year4.png";
import y1 from "./year 1.jpg";
import y2 from "./year 2.jpg";
import one from "./year  1.jpeg";
import two from "./year  2.jpg";
import three from "./y1.jpg";
import four from "./y2.jpg";
import five from "./y3.jpg";
import six from "./y4.jpg";
import seven from "./y5.jpg";

const Year = () => {
  return (
    <div>
      <style>{`
        body {
          background: rgba(240, 211, 188, 0.7);
          margin: 0;
        }
        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(210, 212, 224, 0.7);
          padding: 20px 40px;
        }
        .header-left .college-logo {
          height: 70px;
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
        h2{
          color: #002366;
        }
        .college-title {
          font-size: 1.3rem;
          font-weight: 600;
        }
        .college-name {
          font-size: 2rem;
          font-weight: 800;
          letter-spacing: 1px;
        }
        .year-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
          padding: 40px;
        }
        .year-grid-narrow {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          padding: 40px;
          max-width: 500px;
          margin: 0 auto;
        }
        .year-card {
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          text-align: center;
          padding: 16px;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .year-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 6px 16px rgba(0,0,0,0.15);
        }
        .year-card img {
          width: 100%;
          height: 200px;
          object-fit: cover;
          border-radius: 8px;
        }
        .year-card h3 {
          margin-top: 12px;
          color: #002366;
          font-size: 1.2rem;
          font-weight: 700;
        }
        .parallax {
          background-image: url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH9piB30zZrSiIw4dtRepw1Cv07E-ba6iPLA&s');
          min-height: 200px;
          background-attachment: fixed;
          background-position: center;
          background-repeat: no-repeat;
          background-size: cover;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #07080cff;
          font-size: 2rem;
          font-weight: bold;
        }
      `}</style>

      {/* Header */}
      <header className="header">
        <div className="header-left">
          <img src={logo} alt="College Logo" className="college-logo" />
        </div>
        <div className="header-center">
          <h2 className="college-title">DVR & Dr.HS</h2>
          <h1 className="college-name">MIC COLLEGE OF TECHNOLOGY</h1>
        </div>
      </header>

      {/* Parallax Hero Section */}
      <div className="parallax">BTECH Section</div>

      {/* BTECH Section */}
      <div className="year-grid">
        <div className="year-card">
          <img src={year1} alt="Year 1" />
          <h3>Year 1</h3>
        </div>
        <div className="year-card">
          <img src={year2} alt="Year 2" />
          <h3>Year 2</h3>
        </div>
        <div className="year-card">
          <img src={year3} alt="Year 3" />
          <h3>Year 3</h3>
        </div>
        <div className="year-card">
          <img src={year4} alt="Year 4" />
          <h3>Year 4</h3>
        </div>
      </div>

      {/* Parallax */}
      <div className="parallax">MTECH Section</div>

      {/* MTECH Section */}
      <div className="year-grid-narrow">
        <div className="year-card">
          <img src={y1} alt="Year 1" />
          <h3>Year 1</h3>
        </div>
        <div className="year-card">
          <img src={y2} alt="Year 2" />
          <h3>Year 2</h3>
        </div>
      </div>

      {/* Parallax */}
      <div className="parallax">MBA Section</div>

      {/* MBA Section */}
      <div className="year-grid-narrow">
        <div className="year-card">
          <img src={one} alt="Year 1" />
          <h3>Year 1</h3>
        </div>
        <div className="year-card">
          <img src={two} alt="Year 2" />
          <h3>Year 2</h3>
        </div>
      </div>

      {/* Parallax */}
      <div className="parallax">MCA Section</div>

      {/* MCA Section */}
      <div className="year-grid-narrow">
        <div className="year-card">
          <img src={three} alt="Year 1" />
          <h3>Year 1</h3>
        </div>
        <div className="year-card">
          <img src={four} alt="Year 2" />
          <h3>Year 2</h3>
        </div>
      </div>

      {/* Parallax */}
      <div className="parallax">DIPLOMA Section</div>

      {/* DIPLOMA Section */}
      <div className="year-grid">
        <div className="year-card">
          <img src={five} alt="Year 1" />
          <h3>Year 1</h3>
        </div>
        <div className="year-card">
          <img src={six} alt="Year 2" />
          <h3>Year 2</h3>
        </div>
        <div className="year-card">
          <img src={seven} alt="Year 3" />
          <h3>Year 3</h3>
        </div>
      </div>
    </div>
  );
};

export default Year;
