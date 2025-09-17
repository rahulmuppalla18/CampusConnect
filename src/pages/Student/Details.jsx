import React, { useState } from "react";
import logo from "../../assets/MIC_LOGO-300x196.jpg";

const Details = () => {
  const [activeItem, setActiveItem] = useState("Profile"); // default is Profile
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState("");

  // Profile form state
  const [profile, setProfile] = useState({
    fullName: "",
    branchSection: "",
    rollNo: "",
    email: "",
    gender: "",
    address: ""
  });

  const navItems = [
    "Profile",
    "Upcoming Events",
    "Academic Calendar",
    "Syllabus",
    "Attendance",
    "Time Table",
    "Materials",
    "Marks",
    "Notices"
  ];

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) {
      setSelectedFile(null);
      return;
    }

    if (activeItem === "Attendance" || activeItem === "Marks") {
      const validExcelTypes = [
        "application/vnd.ms-excel",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "application/vnd.ms-excel.sheet.macroEnabled.12"
      ];

      const fileExtension = file.name.split(".").pop().toLowerCase();
      const isValidExcel =
        validExcelTypes.includes(file.type) ||
        ["xls", "xlsx", "xlsm"].includes(fileExtension);

      if (!isValidExcel) {
        setUploadStatus("Error: Only Excel files are allowed for " + activeItem);
        setSelectedFile(null);
        e.target.value = "";
        return;
      }
    }

    setSelectedFile(file);
    setUploadStatus("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!subject) {
      setUploadStatus("Error: Subject is required");
      return;
    }

    if (!selectedFile) {
      setUploadStatus("Error: Please select a file to upload");
      return;
    }

    setUploadStatus("Uploading...");
    setTimeout(() => {
      setUploadStatus("File uploaded successfully!");
      setSubject("");
      setDescription("");
      setSelectedFile(null);
      document.getElementById("file-input").value = "";
    }, 1500);
  };

  const handleTabChange = (item) => {
    setActiveItem(item);
    setSubject("");
    setDescription("");
    setSelectedFile(null);
    setUploadStatus("");
    const fileInput = document.getElementById("file-input");
    if (fileInput) fileInput.value = "";
  };

  // Profile form update
  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Arial, sans-serif" }}>
      <style>{`
        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(210, 212, 224, 0.7);
          padding: 20px 40px;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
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
        
        .college-title {
          font-size: 1.3rem;
          font-weight: 600;
        }
        
        .college-name {
          font-size: 2rem;
          font-weight: 800;
          letter-spacing: 1px;
        }
        
        .nav-container {
          width: 250px;
          background-color: rgba(210, 212, 224, 0.7);
          height: 100vh;
          position: fixed;
          top: 110px;
          left: 0;
          overflow-y: auto;
          padding-top: 20px;
          z-index: 900;
        }
        
        .nav-item {
          padding: 15px 25px;
          cursor: pointer;
          transition: background-color 0.3s;
          display: flex;
          align-items: center;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          color: #002366;
          font-weight: 600;
        }
        
        .nav-item:hover {
          background-color: #001a4d;
          color: #fffef8ff;
        }
        
        .nav-item.active {
          background-color: #001133;
          border-left: 4px solid #ffcc00;
          color: #fffef8ff;
        }
        
        .content-area {
          margin-left: 250px;
          margin-top: 110px;
          padding: 30px;
          flex: 1;
        }
        
        .main-content {
          background-color: white;
          padding: 30px;
          border-radius: 8px;
          min-height: 400px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.08);
        }
        
        .form-group {
          margin-bottom: 20px;
        }
        
        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 600;
          color: #002366;
        }
        
        .form-control {
          width: 100%;
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 4px;
          font-size: 16px;
          box-sizing: border-box;
        }
        
        textarea.form-control {
          min-height: 100px;
          resize: vertical;
        }
        
        .radio-group {
          display: flex;
          gap: 15px;
          margin-top: 8px;
        }
        
        .submit-btn {
          background-color: #002366;
          color: white;
          border: none;
          padding: 12px 25px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 16px;
          font-weight: 600;
          transition: background-color 0.3s;
        }
        
        .submit-btn:hover {
          background-color: #001133;
        }
        
        .upload-status {
          margin-top: 15px;
          padding: 10px;
          border-radius: 4px;
          font-weight: 500;
        }
        
        .status-success {
          background-color: #d4edda;
          color: #155724;
        }
        
        .status-error {
          background-color: #f8d7da;
          color: #721c24;
        }
        
        .status-uploading {
          background-color: #cce5ff;
          color: #004085;
        }
        
        .section-title {
          color: #002366;
          border-bottom: 2px solid #ffcc00;
          padding-bottom: 10px;
          margin-top: 0;
        }
      `}</style>

      <header className="header">
        <div className="header-left">
          <img src={logo} alt="College Logo" className="college-logo" />
        </div>
        <div className="header-center">
          <h2 className="college-title">DVR & Dr.HS</h2>
          <h1 className="college-name">MIC COLLEGE OF TECHNOLOGY</h1>
        </div>
      </header>

      <div className="nav-container">
        {navItems.map((item) => (
          <div
            key={item}
            className={`nav-item ${activeItem === item ? "active" : ""}`}
            onClick={() => handleTabChange(item)}
          >
            {item}
          </div>
        ))}
      </div>

      <div className="content-area">
        <div className="main-content">
          <h2 className="section-title">{activeItem}</h2>

          {/* Profile Page */}
          {activeItem === "Profile" && (
  <div>
    {/* If profile is saved, show details */}
    {profile.saved ? (
      <div>
        <h3>Profile Details</h3>
        <p><strong>Full Name:</strong> {profile.fullName}</p>
        <p><strong>Branch & Section:</strong> {profile.branchSection}</p>
        <p><strong>Roll No:</strong> {profile.rollNo}</p>
        <p><strong>DOB:</strong> {profile.DOB}</p>
        <p><strong>Email:</strong> {profile.email}</p>
        <p><strong>Gender:</strong> {profile.gender}</p>
        <p><strong>Address:</strong> {profile.address}</p>

        <button
          className="submit-btn"
          onClick={() => setProfile({ ...profile, saved: false })}
        >
          Edit Profile
        </button>
      </div>
    ) : (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setProfile({ ...profile, saved: true });
        }}
      >
        <div className="form-group">
          <label>Full Name *</label>
          <input
            type="text"
            name="fullName"
            className="form-control"
            value={profile.fullName}
            onChange={handleProfileChange}
            placeholder="Enter your full name"
            required
          />
        </div>

        <div className="form-group">
          <label>Branch & Section *</label>
          <input
            type="text"
            name="branchSection"
            className="form-control"
            value={profile.branchSection}
            onChange={handleProfileChange}
            placeholder="Enter your branch & section"
            required
          />
        </div>

        <div className="form-group">
          <label>Roll No *</label>
          <input
            type="text"
            name="rollNo"
            className="form-control"
            value={profile.rollNo}
            onChange={handleProfileChange}
            placeholder="Enter your roll number"
            required
          />
        </div>

        <div className="form-group">
          <label>DOB *</label>
          <input
            type="text"
            name="DOB"
            className="form-control"
            value={profile.DOB}
            onChange={handleProfileChange}
            placeholder="Enter your date of birth"
            required
          />
        </div>

        <div className="form-group">
          <label>Gmail *</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={profile.email}
            onChange={handleProfileChange}
            placeholder="Enter your Gmail"
            required
          />
        </div>

        <div className="form-group">
          <label>Gender *</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="gender"
                value="Male"
                checked={profile.gender === "Male"}
                onChange={handleProfileChange}
              />{" "}
              Male
            </label>
            <label>
              <input
                type="radio"
                name="gender"
                value="Female"
                checked={profile.gender === "Female"}
                onChange={handleProfileChange}
              />{" "}
              Female
            </label>
          </div>
        </div>

        <div className="form-group">
          <label>Address *</label>
          <textarea
            name="address"
            className="form-control"
            value={profile.address}
            onChange={handleProfileChange}
            placeholder="Enter your address"
            required
          />
        </div>

        <button type="submit" className="submit-btn">
          Save Profile
        </button>
      </form>
    )}
  </div>
)}


          {/* Upcoming Events Page */}
          {activeItem === "Upcoming Events" && (
            <div>
              <p>📅 Upcoming events will be displayed here.</p>
            </div>
          )}
             {activeItem === "Academic Calendar" && (
            <div>
              <p>📅 Academic Calendar will be displayed here.</p>
            </div>
          )}
          {activeItem === "Syllabus" && (
            <div>
              <p>📋 Syllabus will be displayed here.</p>
            </div>
          )}
          {activeItem === "Attendance" && (
            <div>
              <p>📅 Attendance will be displayed here.</p>
            </div>
          )}
          {activeItem === "Time Table" && (
            <div>
              <p>📆 Time Table will be displayed here.</p>
            </div>
          )}
          {activeItem === "Materials" && (
            <div>
              <p>📄 Materials will be displayed here.</p>
            </div>
          )}
          {activeItem === "Marks" && (
            <div>
              <p>🔎 Marks will be displayed here.</p>
            </div>
          )}
          {activeItem === "Notices" && (
            <div>
              <p>📢 Notices will be displayed here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Details;
