import React from 'react';
import { Link } from 'react-router-dom'; // Use Link for internal navigation
import Header from '../components/Header'; 
import './Login.css'; // New styling file for the Login page

// Simple SVG for the back arrow icon
const IconArrowBack = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
);

// Simple SVG for the password visibility eye
const IconEye = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
);


const Login = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this is where you'd handle user authentication
    console.log('Login form submitted!');
    alert('Login functionality coming soon!');
  };

  return (
    <>
      <Header /> 
      <div className="login-page-container">
        <div className="login-card">
          
          {/* Back Arrow and Header */}
          <div className="login-header-nav">
              <Link to="/" className="back-arrow-link"><IconArrowBack /></Link>
          </div>

          <h2 className="login-title">Welcome Back!</h2>
          <p className="login-subtitle-top">Log in to continue learning.</p>
          
          {/* Social Login Button */}
          <button className="social-login-button google-button">
            <img src="https://cdn.brandfetch.io/id6O2oGzv-/theme/dark/symbol.svg?c=1dxbfHSJFAPEGdCLU4o5B" alt="Google Logo" className="google-icon" />
            Sign in with Google
          </button>
          
          {/* Divider */}
          <div className="divider-or">
            <span className="divider-text">or Sign in with Email</span>
          </div>

          {/* Email Form */}
          <form className="login-form" onSubmit={handleSubmit}>
            
            <div className="form-group">
              <input type="email" id="email" placeholder="Email" required />
            </div>
            
            <div className="form-group password-group">
              <input type="password" id="password" placeholder="Password" required />
              <span className="password-toggle">
                <IconEye />
              </span>
            </div>

            <div className="form-group forgot-password">
                <a href="/forgot-password">Forgot Password?</a>
            </div>

            <button type="submit" className="login-submit-button">
              Log In
            </button>
          </form>

          <p className="signup-link-bottom">
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default Login;