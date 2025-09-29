import React, { useState } from 'react';
import './LoginPage.css';
import apiService from '../services/api';

function LoginPage({ onLogin }) {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');
  const [forgotPasswordMessage, setForgotPasswordMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Call API to login
      const response = await apiService.login(formData.username, formData.password);
      
      if (response.success) {
        // Store token and user info
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
        
        onLogin(response.user);
      } else {
        setError(response.message || 'Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      setError(error.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setForgotPasswordMessage('');

    try {
      const response = await apiService.request('/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email: forgotPasswordEmail })
      });

      if (response.success) {
        setForgotPasswordMessage('Password reset email sent! Check your inbox.');
        setForgotPasswordEmail('');
        setShowForgotPassword(false);
      } else {
        setForgotPasswordMessage(response.message || 'Failed to send reset email');
      }
    } catch (error) {
      setForgotPasswordMessage(error.message || 'Failed to send reset email');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <div className="logo">
            <i className="fas fa-seedling"></i>
            <h1>AgriSeed Connect</h1>
          </div>
          <p>Team Portal</p>
        </div>

        <div className="login-form-container">
          <h2>Welcome Back</h2>
          <p>Sign in to access your inventory management dashboard</p>

          {error && (
            <div className="error-message">
              <i className="fas fa-exclamation-circle"></i>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <div className="input-wrapper">
                <i className="fas fa-user"></i>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  placeholder="Enter your username"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <i className="fas fa-lock"></i>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Enter your password"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            <button 
              type="submit" 
              className={`login-btn ${isLoading ? 'loading' : ''}`}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  Signing In...
                </>
              ) : (
                <>
                  <i className="fas fa-sign-in-alt"></i>
                  Sign In
                </>
              )}
            </button>
          </form>

          <div className="forgot-password-section">
            <button 
              type="button"
              className="forgot-password-btn"
              onClick={() => setShowForgotPassword(!showForgotPassword)}
            >
              <i className="fas fa-key"></i>
              Forgot Password?
            </button>

            {showForgotPassword && (
              <div className="forgot-password-form">
                <h3>Reset Password</h3>
                <p>Enter your email address and we'll send you a password reset link.</p>
                
                {forgotPasswordMessage && (
                  <div className={`forgot-password-message ${forgotPasswordMessage.includes('sent') ? 'success' : 'error'}`}>
                    <i className={`fas ${forgotPasswordMessage.includes('sent') ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
                    {forgotPasswordMessage}
                  </div>
                )}

                <form onSubmit={handleForgotPassword}>
                  <div className="form-group">
                    <label htmlFor="forgotEmail">Email Address</label>
                    <div className="input-wrapper">
                      <i className="fas fa-envelope"></i>
                      <input
                        type="email"
                        id="forgotEmail"
                        value={forgotPasswordEmail}
                        onChange={(e) => setForgotPasswordEmail(e.target.value)}
                        placeholder="Enter your email address"
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  <div className="forgot-password-actions">
                    <button 
                      type="submit" 
                      className="reset-btn"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <i className="fas fa-spinner fa-spin"></i>
                          Sending...
                        </>
                      ) : (
                        <>
                          <i className="fas fa-paper-plane"></i>
                          Send Reset Link
                        </>
                      )}
                    </button>
                    <button 
                      type="button"
                      className="cancel-btn"
                      onClick={() => {
                        setShowForgotPassword(false);
                        setForgotPasswordMessage('');
                        setForgotPasswordEmail('');
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>

          <div className="login-info">
            <div className="info-card">
              <i className="fas fa-info-circle"></i>
              <div>
                <h4>Secure Access</h4>
                <p>Only admin-created accounts can access this system. Contact your administrator for login credentials.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="login-footer">
          <p>&copy; 2024 AgriSeed Connect. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
