import "./Loginpage.css";
import { useNavigate } from "react-router-dom";

export default function AuthWrapper({ children, showAdminButton = true }) {
  const navigate = useNavigate();

  const handleAdminLogin = () => {
    navigate("/admin-login");
  };

  return (
    <div className="website-container">
      <header className="website-header">
        <div className="header-content">
          <div className="logo">
            <h1>Back 2 You</h1>
            <span className="logo-subtitle">Every lost thing has a way back</span>
          </div>
          <nav className="navigation">
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#contact">Contact</a>
            {/* Conditionally show Admin Login Button */}
            {showAdminButton && (
              <a
                onClick={handleAdminLogin}
                className="nav-admin-link"
                style={{ cursor: "pointer" }}
              >
                <span className="admin-icon">🛡️</span>
                Admin
              </a>
            )}
          </nav>
        </div>
      </header>

      <main className="main-content">
        <div className="hero-content">
          <h1>Find What You Lost, Return What You Found</h1>

          <div className="features-grid">
            <div className="feature">
              <span className="feature-icon">✨</span>
              <h3>Easy to Use</h3>
              <p>Simple UI with great experience</p>
            </div>
            <div className="feature">
              <span className="feature-icon">🔒</span>
              <h3>Secure & Trusted</h3>
              <p>Verified accounts and secure item handling process</p>
            </div>
            <div className="feature">
              <span className="feature-icon">👥</span>
              <h3>Community Driven</h3>
              <p>Help others while getting help for your lost items</p>
            </div>
          </div>
        </div>

        <div className="auth-section">
          <div className="auth-box">
            {/* Conditionally show Admin Access Note */}
            {showAdminButton && (
              <div className="admin-access-note">
                <span className="note-icon">ℹ️</span>
                <span>Admin Access: Use the Admin button in the navigation</span>
              </div>
            )}
            {children}
          </div>
        </div>
      </main>

      <footer className="website-footer">
        <div className="footer-bottom">
          <p>&copy; Back 2 You 2025</p>
          <div className="admin-footer-note">
            <span>Admin Portal</span>
            <span>•</span>
            <span>Secure Access</span>
          </div>
        </div>
      </footer>
    </div>
  );
}