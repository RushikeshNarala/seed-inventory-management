import React, { useState } from 'react';
import './SecondaryNavigation.css';

function SecondaryNavigation({ currentPage, onPageChange, user }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleNavClick = (page) => {
    onPageChange(page);
    setIsMobileMenuOpen(false);
  };

  // Only show this navigation if user is logged in
  if (!user) {
    return null;
  }

  return (
    <nav className="secondary-navbar">
      <div className="secondary-nav-container">
        <div className="secondary-nav-brand">
          <i className="fas fa-tachometer-alt"></i>
          <span>Dashboard</span>
        </div>
        
        <div className={`secondary-nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <ul className="secondary-nav-list">
            <li className={currentPage === 'inventory' ? 'active' : ''}>
              <button onClick={() => handleNavClick('inventory')} className="secondary-nav-link">
                <i className="fas fa-boxes"></i>
                <span>Inventory</span>
              </button>
            </li>
            {user.role === 'admin' && (
              <li className={currentPage === 'admin' ? 'active' : ''}>
                <button onClick={() => handleNavClick('admin')} className="secondary-nav-link">
                  <i className="fas fa-shield-alt"></i>
                  <span>Admin Panel</span>
                </button>
              </li>
            )}
          </ul>
        </div>

        <div className="secondary-mobile-menu-toggle" onClick={toggleMobileMenu}>
          <span className={`secondary-hamburger ${isMobileMenuOpen ? 'active' : ''}`}></span>
        </div>
      </div>
    </nav>
  );
}

export default SecondaryNavigation;
