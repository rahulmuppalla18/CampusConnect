import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import logo from "../../assets/MIC_LOGO-300x196.jpg";

const Uploads = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);

  // Sections state starts with A, B, C, plus "add_new"
  const [sections, setSections] = useState(["A", "B", "C", "add_new"]);

  const [activeItem, setActiveItem] = useState("Academic Calendar");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState("");
  const [year, setYear] = useState("");
  const [branch, setBranch] = useState("");
  const [section, setSection] = useState("");

  const navItems = [
    "Academic Calendar",
    "Syllabus",
    "Attendance",
    "Time Table",
    "Materials",
    "Marks",
    "Notices",
    "Upcoming Events",
  ];

  // ✅ Allowed file types config
  const allowedFileTypes = {
    "Attendance": "*", // allow all file types
    "Marks": "*",      // allow all file types
    "Academic Calendar": ["pdf", "docx", "pptx"],
    "Syllabus": ["pdf", "docx"],
    "Time Table": ["pdf", "jpg", "png"],
    "Materials": ["pdf", "pptx", "docx"],
    "Notices": ["pdf", "jpg", "png"],
    "Upcoming Events": "*", // allow all file types
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) {
      setSelectedFile(null);
      return;
    }

    const fileExtension = file.name.split(".").pop().toLowerCase();
    const allowed = allowedFileTypes[activeItem];

    if (allowed !== "*" && !allowed.includes(fileExtension)) {
      setUploadStatus(
        `Error: Only ${allowed.join(", ")} files are allowed for ${activeItem}`
      );
      setSelectedFile(null);
      e.target.value = "";
      return;
    }

    setSelectedFile(file);
    setUploadStatus("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!subject || !selectedFile || !year || !branch || !section) {
      setUploadStatus("Error: Please fill all required fields");
      return;
    }

    setUploadStatus("Uploading...");

    // Simulate API call
    setTimeout(() => {
      const formData = {
        subject,
        description,
        year,
        branch,
        section,
        file: selectedFile.name, // just file name for now
      };

      console.log("Uploading data:", formData);

      setUploadStatus("File uploaded successfully ✅");

      // Reset form
      setSubject("");
      setDescription("");
      setYear("");
      setBranch("");
      setSection("");
      setSelectedFile(null);
      document.getElementById("file-input").value = "";
    }, 1500);
  };

  const handleTabChange = (item) => {
    setActiveItem(item);
    setSubject("");
    setDescription("");
    setYear("");
    setBranch("");
    setSection("");
    setSelectedFile(null);
    setUploadStatus("");
    document.getElementById("file-input").value = "";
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
        .header-left .college-logo { height: 70px; }
        .header-center { text-align: center; flex: 1; }
        .college-title, .college-name { color: #002366; margin: 0; }
        .college-title { font-size: 1.3rem; font-weight: 600; }
        .college-name { font-size: 2rem; font-weight: 800; letter-spacing: 1px; }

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
          border-bottom: 1px solid rgba(255,255,255,0.1);
          color: #002366;
          font-weight: 600;
        }
        .nav-item:hover { background-color: #001a4d; color: #fff; }
        .nav-item.active { background-color: #001133; border-left: 4px solid #ffcc00; color: #fff; }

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
        .form-group { margin-bottom: 20px; }
        .form-group label { display: block; margin-bottom: 8px; font-weight: 600; color: #002366; }
        .form-control { width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 4px; font-size: 16px; }
        textarea.form-control { min-height: 100px; resize: vertical; }
        .file-input { margin: 15px 0; }
        .submit-btn {
          background-color: #002366; color: white; border: none; padding: 12px 25px;
          border-radius: 4px; cursor: pointer; font-size: 16px; font-weight: 600;
        }
        .submit-btn:hover { background-color: #001133; }
        .upload-status { margin-top: 15px; padding: 10px; border-radius: 4px; font-weight: 500; }
        .status-success { background-color: #d4edda; color: #155724; }
        .status-error { background-color: #f8d7da; color: #721c24; }
        .status-uploading { background-color: #cce5ff; color: #004085; }
        .section-title { color: #002366; border-bottom: 2px solid #ffcc00; padding-bottom: 10px; }
        .file-info { margin-top: 10px; font-style: italic; color: #666; }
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

      {/* Sidebar */}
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

      {/* Main Content */}
      <div className="content-area">
        <div className="main-content">
          <h2 className="section-title">{activeItem}</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="subject">Subject *</label>
              <input
                type="text"
                id="subject"
                className="form-control"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Enter subject"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description (Optional)</label>
              <textarea
                id="description"
                className="form-control"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter description"
              />
            </div>

            {/* Year Dropdown */}
            <div className="form-group">
              <label htmlFor="year">Year *</label>
              <select
                id="year"
                className="form-control"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                required
              >
                <option value="">Select Year</option>
                <option value="Year 1">Year 1</option>
                <option value="Year 2">Year 2</option>
                <option value="Year 3">Year 3</option>
                <option value="Year 4">Year 4</option>
              </select>
            </div>

            {/* Branch Dropdown */}
            <div className="form-group">
              <label htmlFor="branch">Branch *</label>
              <select
                id="branch"
                className="form-control"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                required
              >
                <option value="">Select Branch</option>
                <option value="CSE">CSE</option>
                <option value="IT">IT</option>
                <option value="ECE">ECE</option>
                <option value="EEE">EEE</option>
                <option value="AIML">AIML</option>
                <option value="AIDS">AIDS</option>
                <option value="CIVIL">CIVIL</option>
                <option value="MECH">MECH</option>
                <option value="ALL BRANCHES">ALL BRANCHES</option>
              </select>
            </div>

            {/* Section Dropdown */}
            <div className="form-group">
              <label>Section *</label>
              <select
                className="form-control"
                value={section}
                onChange={(e) => {
                  if (e.target.value === "add_new") {
                    // Find next letter dynamically
                    const existing = sections.filter((s) => s !== "add_new");
                    const nextChar = String.fromCharCode(65 + existing.length); // A=65
                    setSections([...existing, nextChar, "add_new"]);
                  } else {
                    setSection(e.target.value);
                  }
                }}
                required
              >
                <option value="">Select Section</option>
                {sections.map((sec, idx) =>
                  sec === "add_new" ? (
                    <option key={idx} value="add_new">
                      ➕ Add another section
                    </option>
                  ) : (
                    <option key={idx} value={sec}>
                      {sec}
                    </option>
                  )
                )}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="file-input">Upload File *</label>
              <input
                type="file"
                id="file-input"
                className="form-control file-input"
                onChange={handleFileChange}
                required
              />
              {allowedFileTypes[activeItem] !== "*" && (
                <div className="file-info">
                  Allowed file types for {activeItem}: {allowedFileTypes[activeItem].join(", ")}
                </div>
              )}
              {selectedFile && (
                <div className="file-info">Selected file: {selectedFile.name}</div>
              )}
            </div>

            <button type="submit" className="submit-btn">
              Upload
            </button>
          </form>

          {uploadStatus && (
            <div
              className={`upload-status ${
                uploadStatus.includes("Error")
                  ? "status-error"
                  : uploadStatus.includes("Uploading")
                  ? "status-uploading"
                  : "status-success"
              }`}
            >
              {uploadStatus}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Uploads;
