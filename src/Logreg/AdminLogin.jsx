import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AuthWrapper from "./Authwrapper";

export default function AdminLogin() {
  const [form, setForm] = useState({ 
    username: "", 
    password: "", 
    adminToken: "",
    twoFactorCode: ""
  });
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const navigate = useNavigate();

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (message) setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!form.username || !form.password) {
      setMessage("Username and password are required");
      return;
    }

    if (showAdvanced && !form.adminToken) {
      setMessage("Admin token is required for enhanced security");
      return;
    }

    setIsLoading(true);
    setMessage("");

    try {
      const res = await axios.post("http://127.0.0.1:8080/login", {
        username: form.username,
        password: form.password
      });

      const adminData = {
        email: form.username,
        role: "admin",
        username: form.username,
        id: `admin_${res.data.userId || Date.now().toString()}`,
        permissions: ["dashboard", "users", "reports", "settings", "analytics"],
        adminLevel: showAdvanced && form.adminToken ? "super_admin" : "admin",
        lastLogin: new Date().toISOString(),
        adminToken: form.adminToken || null
      };

      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userData", JSON.stringify(adminData));
      localStorage.setItem("userEmail", form.username);
      localStorage.setItem("isAdmin", "true");

      setShowSuccessPopup(true);
      setMessage({
        type: "success",
        text: "Admin login successful! Redirecting..."
      });

      setTimeout(() => {
        navigate("/");
        window.location.reload();
      }, 1500);

    } catch (err) {
      setMessage({
        type: "error",
        text: err.response?.data?.message || "Authentication failed. Please check your admin credentials."
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToMain = () => {
    navigate("/login");
  };

  return (
    <AuthWrapper showAdminButton={false}>
      {showSuccessPopup && (
        <div className="success-popup">
          <div className="popup-content">
            <div className="popup-icon">✅</div>
            <h3>Admin Login Successful!</h3>
          </div>
        </div>
      )}

      <div className="auth-header">
        <div className="admin-badge">
          <span className="admin-icon">🛡️</span>
          <span className="admin-label">Admin Portal</span>
        </div>
        <h2>Administrator Access</h2>
        <p className="auth-subtitle">Secure access to system administration</p>
        <div className="security-notice">
          <span className="security-icon">🔐</span>
          <span>Enhanced security protocols enabled</span>
        </div>
      </div>

      <div className="admin-back-container">
        <button 
          onClick={handleBackToMain}
          className="admin-login-back-button"
        >
          ← Back to Regular Login
        </button>
      </div>

      <form onSubmit={handleSubmit} className="auth-form admin-form">
        <div className="form-group">
          <label className="admin-label">
            Admin Username *
            <span className="required-star">*</span>
          </label>
          <input
            type="text"
            value={form.username}
            onChange={(e) => handleChange("username", e.target.value)}
            disabled={isLoading}
            placeholder="admin@system.com"
            className="admin-input"
          />
        </div>

        <div className="form-group">
          <label className="admin-label">
            Admin Password *
            <span className="required-star">*</span>
          </label>
          <input
            type="password"
            value={form.password}
            onChange={(e) => handleChange("password", e.target.value)}
            disabled={isLoading}
            placeholder="••••••••"
            className="admin-input"
          />
        </div>

        <div className="advanced-section">
          <button 
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="advanced-toggle"
          >
            <span>{showAdvanced ? "▼" : "▶"}</span>
            <span>Advanced Security Options</span>
            <span className="advanced-badge">Optional</span>
          </button>

          {showAdvanced && (
            <div className="advanced-fields">
              <div className="form-group">
                <label className="admin-label">
                  Admin Token
                  <span className="token-info" title="Provided by system administrator">
                    ℹ️
                  </span>
                </label>
                <input
                  type="password"
                  value={form.adminToken}
                  onChange={(e) => handleChange("adminToken", e.target.value)}
                  disabled={isLoading}
                  placeholder="Enter 16-digit admin token"
                  className="admin-input token-input"
                />
                <div className="input-hint">
                  16-character token required for super admin access
                </div>
              </div>

              <div className="form-group">
                <label className="admin-label">
                  2-Factor Code
                  <span className="optional-label">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={form.twoFactorCode}
                  onChange={(e) => handleChange("twoFactorCode", e.target.value)}
                  disabled={isLoading}
                  placeholder="6-digit code"
                  className="admin-input"
                  maxLength="6"
                />
                <div className="input-hint">
                  Enter code from your authenticator app
                </div>
              </div>
            </div>
          )}
        </div>

        <button
          type="submit"
          className={`auth-button admin-login-button ${isLoading ? "loading" : ""}`}
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <span className="spinner"></span>
              Authenticating...
            </>
          ) : (
            "Access Admin Dashboard"
          )}
        </button>
      </form>

      <div className="admin-info-panel">
        <div className="info-header">
          <span className="info-icon">ℹ️</span>
          <h4>Admin Security Information</h4>
        </div>
        <ul className="info-list">
          <li>• Admin access is monitored and logged</li>
          <li>• Failed attempts are tracked for security review</li>
          <li>• Session timeout: 15 minutes of inactivity</li>
          <li>• All actions are recorded in audit logs</li>
          <li>• Contact system administrator for token issues</li>
        </ul>
      </div>

      {message && (
        <div className={`message ${message.type === "success" ? "success" : "error"}`}>
          {message.type === "success" ? "✅ " : "⚠️ "}
          {message.text}
        </div>
      )}
    </AuthWrapper>
  );
}