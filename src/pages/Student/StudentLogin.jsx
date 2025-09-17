import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/MIC_LOGO-300x196.jpg";

export default function AuthForm() {
  const [mode, setMode] = useState("login");
  const [rollNumber, setRollNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const resetFields = () => {
    setRollNumber("");
    setEmail("");
    setPassword("");
    setError("");
    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    setTimeout(() => {
      setLoading(false);

      if (mode === "login") {
        if (rollNumber === "admin" && password === "admin") {
          alert("Login successful (demo).");
          resetFields();
          navigate("/details"); // 🔗 redirect to Details.jsx
        } else {
          setError("Invalid roll number or password.");
        }
      }

      if (mode === "signup") {
        alert("Account created successfully (demo).");
        resetFields();
        setMode("login");
      }

      if (mode === "forgot") {
        setMessage("Password reset link has been sent to your email (demo).");
        resetFields();
      }
    }, 1000);
  };

  return (
    <div className="page-container">
      <style>{`
        .page-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background: #92bffaff;
        }
        .card {
          padding: 2em;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          width: 350px;
          text-align: center;
        }
        .logo { width: 100px; margin-bottom: 10px; }
        h2 { margin-bottom: 20px; color: #111827; }
        input {
          width: 100%; padding: 10px; margin-bottom: 10px;
          border: 1px solid #ccc; border-radius: 8px;
        }
        button {
          width: 100%; padding: 10px; margin-top: 10px;
          background: #2563eb; color: white; border: none; border-radius: 8px;
          font-weight: bold; cursor: pointer;
        }
        button:disabled { background: #93c5fd; cursor: not-allowed; }
        .error-message { margin-top: 10px; color: red; }
        .success-message { margin-top: 10px; color: green; }
        .links { margin-top: 15px; font-size: 14px; }
        .links a { color: #2563eb; cursor: pointer; }
      `}</style>

      <div className="card">
        <img src={logo} alt="College Logo" className="logo" />
        <h2>
          {mode === "login" && "Login"}
          {mode === "signup" && "Sign Up"}
          {mode === "forgot" && "Forgot Password"}
        </h2>

        <form onSubmit={handleSubmit}>
          {(mode === "login" || mode === "signup") && (
            <input
              type="text"
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
              placeholder="Enter your roll number"
              required
            />
          )}

          {(mode === "signup" || mode === "forgot") && (
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={
                mode === "forgot"
                  ? "Enter your registered email"
                  : "Enter your email"
              }
              required
            />
          )}

          {(mode === "login" || mode === "signup") && (
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          )}

          <button type="submit" disabled={loading}>
            {loading
              ? mode === "login"
                ? "Logging in..."
                : mode === "signup"
                ? "Creating account..."
                : "Sending..."
              : mode === "login"
              ? "Login"
              : mode === "signup"
              ? "Sign Up"
              : "Send Reset Link"}
          </button>
        </form>

        {error && <div className="error-message">{error}</div>}
        {message && <div className="success-message">{message}</div>}

        <div className="links">
          {mode === "login" && (
            <>
              <a onClick={() => setMode("forgot")}>Forgot Password?</a>
              <br />
              <a onClick={() => setMode("signup")}>
                Don't have an account? Sign Up
              </a>
            </>
          )}
          {mode === "signup" && (
            <a onClick={() => setMode("login")}>Already have an account? Login</a>
          )}
          {mode === "forgot" && (
            <a onClick={() => setMode("login")}>Back to Login</a>
          )}
        </div>
      </div>
    </div>
  );
}

export { AuthForm as LoginForm };
export { AuthForm as SignupForm };
export { AuthForm as ForgotPasswordForm };