import React, { useState } from 'react';
import './Navigation.css';

function Navigation({ currentPage, onPageChange, user, onLogout }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleNavClick = (page) => {
    onPageChange(page);
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    onLogout();
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo" onClick={() => handleNavClick('home')}>
          <i className="fas fa-seedling"></i>
          <span>AgriSeed Connect</span>
        </div>
        
        <div className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <ul className="nav-list">
            <li className={currentPage === 'home' ? 'active' : ''}>
              <button onClick={() => handleNavClick('home')} className="nav-link">Home</button>
            </li>
            <li className={currentPage === 'about' ? 'active' : ''}>
              <button onClick={() => handleNavClick('about')} className="nav-link">About</button>
            </li>
            <li className={currentPage === 'services' ? 'active' : ''}>
              <button onClick={() => handleNavClick('services')} className="nav-link">Services</button>
            </li>
            <li className={currentPage === 'process' ? 'active' : ''}>
              <button onClick={() => handleNavClick('process')} className="nav-link">Process</button>
            </li>
            <li className={currentPage === 'contact' ? 'active' : ''}>
              <button onClick={() => handleNavClick('contact')} className="nav-link">Contact</button>
            </li>
          </ul>

          <div className="nav-auth">
            {user ? (
              <div className="user-menu">
                <div className="user-info">
                  <i className="fas fa-user-circle"></i>
                  <span>{user.username}</span>
                  <span className="user-role">({user.role})</span>
                </div>
                <button onClick={handleLogout} className="logout-btn">
                  <i className="fas fa-sign-out-alt"></i>
                  Logout
                </button>
              </div>
            ) : (
              <button onClick={() => handleNavClick('login')} className="login-btn">
                <i className="fas fa-sign-in-alt"></i>
                Agent Login
              </button>
            )}
          </div>
        </div>

        <div className="mobile-menu-toggle" onClick={toggleMobileMenu}>
          <span className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}></span>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
