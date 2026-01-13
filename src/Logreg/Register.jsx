import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import AuthWrapper from "./Authwrapper";

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (message) setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.username || !form.email || !form.password || !form.confirmPassword) {
      setMessage("Please fill in all fields");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    setIsLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8080/register",
        {
          username: form.username,
          email: form.email,
          password: form.password,
        }
      );

      setMessage("Registration successful! Please login.");
      setForm({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      console.log("Registration response:", res.data);
    } catch (err) {
      setMessage(err.response?.data?.message || "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthWrapper>
      <div className="auth-header">
        <h2>Join Our Community</h2>
        <p className="auth-subtitle">Create an account</p>
      </div>

      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-group">
          <label>Username *</label>
          <input
            type="text"
            value={form.username}
            onChange={(e) => handleInputChange("username", e.target.value)}
            disabled={isLoading}
          />
        </div>

        <div className="form-group">
          <label>Email or Phone *</label>
          <input
            type="text"
            value={form.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            disabled={isLoading}
          />
        </div>

        <div className="form-group">
          <label>Password *</label>
          <input
            type="password"
            value={form.password}
            onChange={(e) => handleInputChange("password", e.target.value)}
            disabled={isLoading}
          />
        </div>

        <div className="form-group">
          <label>Confirm Password *</label>
          <input
            type="password"
            value={form.confirmPassword}
            onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
            disabled={isLoading}
          />
        </div>

        <button
          type="submit"
          className={`auth-button ${isLoading ? "loading" : ""}`}
          disabled={isLoading}
        >
          {isLoading ? "Creating Account..." : "Create Account"}
        </button>
      </form>

      <p className="toggle-text">
        Already have an account? <Link to="/login">Sign In</Link>
      </p>

      {message && <div className="message success">{message}</div>}
    </AuthWrapper>
  );
}
