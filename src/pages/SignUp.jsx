import React from 'react';
import Header from '../components/Header'; // Reusing the existing header
import './SignUp.css'; 

// Simple SVG for the back arrow icon in the design
const IconArrowBack = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
);

// Simple SVG for the password visibility eye
const IconEye = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
);


const SignUp = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Sign Up form submitted!');
    alert('Sign Up functionality coming soon!');
  };

  return (
    <>
      <Header /> 
      <div className="signup-page-container">
        <div className="signup-card">
          
          {/* Back Arrow and Header */}
          <div className="signup-header-nav">
              <a href="/" className="back-arrow-link"><IconArrowBack /></a>
          </div>

          <h2 className="signup-title">Sign Up</h2>
          <p className="signup-subtitle-top">Let's get you set up 🤝</p>
          
          {/* Social Login Button */}
          <button className="social-login-button google-button">
            <img src="https://cdn.brandfetch.io/id6O2oGzv-/theme/dark/symbol.svg?c=1dxbfHSJFAPEGdCLU4o5B" alt="Google Logo" className="google-icon" />
            Sign Up with Google
          </button>
          
          {/* Divider */}
          <div className="divider-or">
            <span className="divider-text">or Sign Up with Email</span>
          </div>

          {/* Email Form */}
          <form className="signup-form" onSubmit={handleSubmit}>
            
            <div className="form-group">
              <input type="text" id="name" placeholder="Full Name" required />
            </div>
            
            <div className="form-group">
              <input type="email" id="email" placeholder="Email" required />
            </div>
            
            <div className="form-group password-group">
              <input type="password" id="password" placeholder="Password" required />
              <span className="password-toggle">
                <IconEye />
              </span>
            </div>

            {/* Terms and Checkbox */}
            <div className="form-group checkbox-group">
                <input type="checkbox" id="terms" required />
                <label htmlFor="terms">I agree to the <a href="/terms">Terms</a> and <a href="/policy">Privacy Policy</a></label>
            </div>

            <button type="submit" className="signup-submit-button">
              Create Account
            </button>
          </form>

          <p className="login-link">
            Already have an account? <a href="/login">Log in</a>
          </p>
        </div>
      </div>
    </>
  );
};

export default SignUp;