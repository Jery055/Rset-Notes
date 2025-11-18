import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Login attempted with email:", email);

    if (email.endsWith("@rajagiri.edu.in")) {
      console.log("Logging in as student");
      alert("You have logged in as a student!");
      navigate("/dashboard", { state: { userType: "Student" } });
    } else if (email.endsWith("@rajagiri.tech.edu.in")) {
      console.log("Logging in as teacher");
      alert("You have logged in as a teacher!");
      navigate("/dashboard", { state: { userType: "Teacher" } });
    } else if (email.endsWith("@rajagiri.admin.edu.in")) {
      console.log("Logging in as approver");
      alert("You have logged in as an approver!");
      navigate("/approver");
    } else {
      console.log("Invalid email");
      alert("Please enter a valid college email");
    }
  };

  return (
    <div className="login-page">
      <div className="login-gradient-bg" />

      <div className="login-container">
        <div className="login-hero">
          <h1 className="app-title">RSET NOTES</h1>
          <p className="app-subtitle">
            Central hub for organised, verified college notes.
          </p>
          <ul className="hero-points">
            <li>🔒 Access restricted to verified RSET members</li>
            <li>📚 Notes organised by branch, year & subject</li>
            <li>✅ Teacher-approved edits from students</li>
          </ul>
        </div>

        <div className="login-box glass-card">
          <div className="logo-section">
            <h2 className="login-heading">Welcome back 👋</h2>
            <p className="login-caption">
              Sign in with your college email to continue.
            </p>
          </div>

          <form className="login-form" onSubmit={handleLogin}>
            <div className="input-field">
              <label>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@rajagiri.edu.in"
                required
              />
            </div>

            <div className="input-field">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>

            <button type="submit" className="login-btn">
              Login
            </button>
          </form>

          <div className="login-footer">
            <p className="footer-text">
              Only college emails are allowed. Contact admin for access issues.
            </p>
            <p className="footer-copy">&copy; 2024 RSET Notes Hub</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
