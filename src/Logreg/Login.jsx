import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import AuthWrapper from "./Authwrapper";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const navigate = useNavigate();

  const handleInputChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (message) setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      setMessage("Please fill in all fields");
      return;
    }

    setIsLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:8080/login", {
        email: form.email,
        password: form.password,
      });

      // Save user data
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userData", JSON.stringify(res.data.user));
      localStorage.setItem("userEmail", res.data.user.email);

      setShowSuccessPopup(true);

      setTimeout(() => {
        navigate("/");
        window.location.reload();
      }, 1500);

    } catch (err) {
      setMessage(err.response?.data?.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthWrapper>
      {showSuccessPopup && (
        <div className="success-popup">
          <div className="popup-content">
            <div className="popup-icon">✅</div>
            <h3>Login Successful!</h3>
          </div>
        </div>
      )}

      <div className="auth-header">
        <h2>Welcome Back!</h2>
        <p className="auth-subtitle">Sign in to access your dashboard</p>
      </div>

      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            disabled={isLoading}
            placeholder="Enter your email"
          />
        </div>

        <div className="form-group">
          <label>Password *</label>
          <input
            type="password"
            value={form.password}
            onChange={(e) => handleInputChange("password", e.target.value)}
            disabled={isLoading}
            placeholder="Enter your password"
          />
        </div>

        <button
          type="submit"
          className={`auth-button ${isLoading ? "loading" : ""}`}
          disabled={isLoading}
        >
          {isLoading ? "Signing In..." : "Sign In"}
        </button>
      </form>

      <p className="toggle-text">
        Don't have an account? <Link to="/register">Sign Up</Link>
      </p>

      {message && <div className="message error">{message}</div>}
    </AuthWrapper>
  );
}
