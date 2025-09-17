import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/MIC_LOGO-300x196.jpg";

const globalStyles = `
  body {
    margin: 0;
    height: 100vh;    
    background:  #92bffaff;
    display: flex;
    justify-content: center;
    align-items: center;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  }
  .app-background {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    width: 100%;
    padding: 20px;
  }
  .form-box {
    background: #fff;
    border-radius: 16px;
    box-shadow: 0 6px 20px rgba(0,0,0,0.25);
    width: 100%;
    max-width: 300px;
    padding: 20px;
    text-align: center;
    animation: fadeIn 0.8s ease;
  }
  .form-box img {
    height:90px;
    width: auto;
  }
  .form-box h2 {
    margin-bottom: 24px;
    color: #002366;
    font-size: 1.7rem;
    font-weight: 700;
    letter-spacing: 0.5px;
  }
  .input-group {
    position: relative;
    margin-bottom: 20px;
  }
  .input-label {
    display: block;
    margin-bottom: 6px;
    font-weight: 600;
    font-size: 0.9rem;
    color: #333;
  }
  .input-icon {
    position: absolute;
    left: 12px;
    top: 38px;
    color: #666;
    font-size: 1rem;
  }
  input {
    width: 80%;
    padding: 12px 14px 12px 36px; /* space for icon */
    border-radius: 8px;
    border: 1px solid #ccc;
    font-size: 1rem;
    outline: none;
    transition: border 0.3s, box-shadow 0.3s;
  }
  input:focus {
    border-color: #002366;
    box-shadow: 0 0 6px rgba(0,35,102,0.25);
  }
  button {
    width: 100%;
    padding: 12px;
    background: linear-gradient(90deg, #002366, #0047ab);
    color: white;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    font-size: 1rem;
    cursor: pointer;
    margin-top: 8px;
    transition: transform 0.2s, opacity 0.3s;
  }
  button:hover {
    opacity: 0.95;
    transform: translateY(-2px);
  }
  .link-text {
    color: #002366;
    font-weight: 600;
    text-decoration: none;
    transition: color 0.2s;
  }
  .link-text:hover {
    text-decoration: underline;
    color: #0047ab;
  }
  .extra-links {
    margin-top: 18px;
    font-size: 0.9rem;
  }
  .forgot-link {
    text-align: right;
    margin: -5px 0 20px 0;
    font-size: 0.9rem;
  }
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(15px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

// ✅ Signup Component
export function Signup() {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    navigate("/years");
  };

  return (
    <div className="app-background">
      <style>{globalStyles}</style>
      <form className="form-box" onSubmit={handleSignup}>
        <img src={logo} alt="Logo" />
        <h2>Create Account</h2>

        <div className="input-group">
          <label className="input-label" htmlFor="fullname">Full Name</label>
          <span className="input-icon">👤</span>
          <input id="fullname" type="text" placeholder="Enter full name" required />
        </div>

        <div className="input-group">
          <label className="input-label" htmlFor="email">Email</label>
          <span className="input-icon">📧</span>
          <input id="email" type="email" placeholder="Enter email" required />
        </div>

        <div className="input-group">
          <label className="input-label" htmlFor="password">Password</label>
          <span className="input-icon">🔒</span>
          <input id="password" type="password" placeholder="Enter password" required />
        </div>

        <div className="input-group">
          <label className="input-label" htmlFor="confirm-password">Confirm Password</label>
          <span className="input-icon">🔒</span>
          <input id="confirm-password" type="password" placeholder="Confirm password" required />
        </div>

        <button type="submit">Sign Up</button>
        <div className="extra-links">
          Already have an account?{" "}
          <Link to="/adminlogin" className="link-text">Login</Link>
        </div>
      </form>
    </div>
  );
}

// ✅ Login Component
// ✅ Login Component
export function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // After login redirect to Uploads page
    navigate("/uploads");  
  };

  return (
    <div className="app-background">
      <style>{globalStyles}</style>
      <form className="form-box" onSubmit={handleLogin}>
        <img src={logo} alt="Logo" />
        <h2>Login</h2>

        <div className="input-group">
          <label className="input-label" htmlFor="email">Email</label>
          <span className="input-icon">📧</span>
          <input id="email" type="email" placeholder="Enter email" required />
        </div>

        <div className="input-group">
          <label className="input-label" htmlFor="password">Password</label>
          <span className="input-icon">🔒</span>
          <input id="password" type="password" placeholder="Enter password" required />
        </div>

        <div className="forgot-link">
          <Link to="/forgot-password" className="link-text">Forgot password?</Link>
        </div>

        <button type="submit">Login</button>
        <div className="extra-links">
          Don’t have an account?{" "}
          <Link to="/signup" className="link-text">Sign Up</Link>
        </div>
        <div className="extra-links">
          <Link to="/" className="link-text">← Back to Home</Link>
        </div>
      </form>
    </div>
  );
}

// ✅ Forgot Password Component
export function ForgotPassword() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      alert("Please enter your email");
      return;
    }
    alert(`Password reset link sent to ${email}`);
  };

  return (
    <div className="app-background">
      <style>{globalStyles}</style>
      <form className="form-box" onSubmit={handleSubmit}>
        <img src={logo} alt="Logo" />
        <h2>Forgot Password</h2>

        <div className="input-group">
          <label className="input-label" htmlFor="email">Email</label>
          <span className="input-icon">📧</span>
          <input id="email" type="email" placeholder="Enter your email"
            value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>

        <button type="submit">Send Reset Link</button>
        <div className="extra-links">
          <Link to="/adminlogin" className="link-text">← Back to Login</Link>
        </div>
      </form>
    </div>
  );
}
