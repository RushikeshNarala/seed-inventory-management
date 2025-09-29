import React, { useState, useEffect } from 'react';
import './App.css';
import Navigation from './components/Navigation';
import SecondaryNavigation from './components/SecondaryNavigation';
import HomePage from './components/HomePage';
import AboutPage from './components/AboutPage';
import ServicesPage from './components/ServicesPage';
import ProcessPage from './components/ProcessPage';
import InventoryPage from './components/InventoryPage';
import ContactPage from './components/ContactPage';
import LoginPage from './components/LoginPage';
import AdminPanel from './components/AdminPanel';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Check for existing login on app load
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        // Check if login is still valid (24 hours)
        const loginTime = new Date(userData.loginTime);
        const now = new Date();
        const hoursDiff = (now - loginTime) / (1000 * 60 * 60);
        
        if (hoursDiff < 24) {
          setUser(userData);
        } else {
          localStorage.removeItem('user');
        }
      } catch (error) {
        localStorage.removeItem('user');
      }
    }
  }, []);

  // Scroll to top when page changes
  useEffect(() => {
    console.log('Page changed to:', currentPage);
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }, [currentPage]);

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentPage('inventory'); // Redirect to inventory after login
  };

  const handlePageChange = (page) => {
    setIsLoading(true);
    setCurrentPage(page);
    // Loading state will be cleared when the page renders
    setTimeout(() => setIsLoading(false), 100);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('home'); // Redirect to home after logout
  };

  const renderPage = () => {
    try {
      // If user is not logged in and trying to access inventory, show login
      if (currentPage === 'inventory' && !user) {
        return <LoginPage onLogin={handleLogin} />;
      }

      // If user is logged in and trying to access login page, redirect to inventory
      if (currentPage === 'login' && user) {
        setCurrentPage('inventory');
        return null;
      }

      // If user is not logged in and trying to access admin, show login
      if (currentPage === 'admin' && !user) {
        return <LoginPage onLogin={handleLogin} />;
      }

      // If user is logged in but not admin and trying to access admin, redirect to inventory
      if (currentPage === 'admin' && user && user.role !== 'admin') {
        setCurrentPage('inventory');
        return null;
      }

      switch (currentPage) {
        case 'home':
          return <HomePage />;
        case 'about':
          return <AboutPage />;
        case 'services':
          return <ServicesPage />;
        case 'process':
          return <ProcessPage />;
        case 'inventory':
          return user ? <InventoryPage user={user} /> : <LoginPage onLogin={handleLogin} />;
        case 'admin':
          return user && user.role === 'admin' ? <AdminPanel user={user} /> : <LoginPage onLogin={handleLogin} />;
        case 'contact':
          return <ContactPage />;
        case 'login':
          return <LoginPage onLogin={handleLogin} />;
        default:
          return <HomePage />;
      }
    } catch (error) {
      console.error('Error rendering page:', error);
      return (
        <div className="error-page">
          <h2>Something went wrong</h2>
          <p>Please try refreshing the page or contact support.</p>
        </div>
      );
    }
  };

  return (
    <div className="App">
      <Navigation 
        currentPage={currentPage} 
        onPageChange={handlePageChange} 
        user={user}
        onLogout={handleLogout}
      />
      <SecondaryNavigation 
        currentPage={currentPage} 
        onPageChange={handlePageChange} 
        user={user}
      />
      <main className="main-content">
        {isLoading ? (
          <div className="loading-spinner">
            <i className="fas fa-spinner fa-spin"></i>
            <p>Loading...</p>
          </div>
        ) : (
          renderPage()
        )}
      </main>
    </div>
  );
}

export default App;
