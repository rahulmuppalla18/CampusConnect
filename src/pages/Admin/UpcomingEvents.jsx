import React, { useEffect } from "react";

const UpcomingEvents = () => {
  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.height = "100vh";
    document.documentElement.style.height = "100vh";
    document.body.style.backgroundColor = "#eef6fc";

    return () => {
      document.body.style.backgroundColor = "";
    };
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px 20px",
        fontFamily: "'Segoe UI', sans-serif",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "600px",
          padding: "40px",
          background: "white",
          borderRadius: "16px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
        }}
      >
        <h2
          style={{
            color: "#1e3a8a",
            textAlign: "center",
            marginBottom: "30px",
            fontSize: "1.8rem",
          }}
        >
          Add Upcoming Event
        </h2>

        <form style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {/* Subject */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontWeight: "600", color: "#374151" }}>Subject</label>
            <input
              type="text"
              placeholder="Enter subject"
              required
              style={{
                padding: "12px",
                borderRadius: "10px",
                border: "1px solid #cbd5e1",
                fontSize: "1rem",
                outline: "none",
              }}
              onFocus={(e) =>
                (e.target.style.border = "1px solid #3b82f6")
              }
              onBlur={(e) => (e.target.style.border = "1px solid #cbd5e1")}
            />
          </div>

          {/* Description */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontWeight: "600", color: "#374151" }}>
              Description
            </label>
            <textarea
              rows="4"
              placeholder="Enter description"
              required
              style={{
                padding: "12px",
                borderRadius: "10px",
                border: "1px solid #cbd5e1",
                fontSize: "1rem",
                outline: "none",
              }}
              onFocus={(e) =>
                (e.target.style.border = "1px solid #3b82f6")
              }
              onBlur={(e) => (e.target.style.border = "1px solid #cbd5e1")}
            ></textarea>
          </div>

          {/* Upload PDF */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontWeight: "600", color: "#374151" }}>
              Upload PDF
            </label>
            <input
              type="file"
              accept="application/pdf"
              required
              style={{
                padding: "8px 0",
                fontSize: "0.95rem",
                cursor: "pointer",
              }}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            style={{
              background: "linear-gradient(135deg, #2563eb, #3b82f6)",
              color: "white",
              padding: "12px",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "600",
              fontSize: "1rem",
              transition: "all 0.3s ease",
            }}
            onMouseOver={(e) =>
              (e.target.style.background =
                "linear-gradient(135deg, #1e40af, #2563eb)")
            }
            onMouseOut={(e) =>
              (e.target.style.background =
                "linear-gradient(135deg, #2563eb, #3b82f6)")
            }
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpcomingEvents;
