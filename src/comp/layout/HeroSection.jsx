
import Back2u from '../../assets/Back2u.jpg';
import React from 'react';

export const HeroSection = ({ isLoggedIn, userEmail, onLogin, onLogout }) => {
  return (
    <div className="hero-section">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-left">
          <div className="logo-container">
            <img 
              src={Back2u}
              alt="Back 2 You Logo" 
              className="logo-image"
              onError={(e) => {
                e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMzIiIGZpbGw9IiNmZmYiLz4KPHBhdGggZD0iTTMyIDQwQzM2LjQxODMgNDAgNDAgMzYuNDE4MyA0MCAzMkM0MCAyNy41ODE3IDM2LjQxODMgMjQgMzIgMjRDMjcuNTgxNyAyNCAyNCAyNy41ODE3IDI0IDMyQzI0IDM2LjQxODMgMjcuNTgxNyA0MCAzMiA0MFoiIGZpbGw9IiNkYzI2MjYiLz4KPHBhdGggZD0iTTI4IDI4SDM2VjM2SDI4VjI4WiIgZmlsbD0iI2ZmZiIvPgo8L3N2Zz4K';
              }}
            />
          </div>
          <h1 className="site-title">
            Back <span className="red-text">2</span> You
          </h1>
          
        </div>
        
        {isLoggedIn ? (
          <div className="user-section">
            <span className="user-email">Welcome, {userEmail}</span>
            <button className="logout-btn" onClick={onLogout}>
              Logout
            </button>
          </div>
        ) : (
          <button className="login-btn" onClick={onLogin}>
            Login
          </button>
        )}
      </nav>

      {/* Hero Content - REMOVE THE ACTION BUTTONS FROM HERE */}
      <div className="hero-content">
        <p className="hero-subtitle">
          <span className="white-text">Every lost </span>
          <span className="red-text">  thing has a</span>
          <span className="white-text"> way back </span>
          
        </p>
      </div>

     
    </div>
  );
};