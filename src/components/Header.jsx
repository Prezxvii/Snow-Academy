import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // <-- NEW IMPORT
import DropdownMenu from './DropdownMenu';
import './Header.css';

const Header = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const navLinks = [
    { name: 'Home', url: '/' },
    { name: 'About', url: '/about' },
    { name: 'Community', url: '/community' },
    { name: 'FAQ', url: '/faq' },
    { name: 'Contact', url: '/contact' },
  ];

  return (
    <header className="header-container sticky-header">
      
      {/* Left: Logo - Linking the logo to the Home page is standard practice */}
      <div className="header-logo-container">
        {/* Changed to Link */}
        <Link to="/" className="header-logo-link"> 
            <span className="logo-initials">SA</span>
            <span className="logo-site-name">{` SNOW ACADEMY `}</span>
        </Link>
      </div>

      {/* Center: Navbar Links */}
      <nav className="nav-links-container">
        <ul className="header-links">
          {navLinks.map((link) => (
            // Using Link instead of Fragment here for cleaner structure
            <li className="header-link-item" key={link.name}>
              {/* Dropdown for Courses */}
              {link.name === 'About' && ( // NOTE: Your logic inserts 'Courses' before 'About'
                <li
                  className="header-link-item dropdown-toggle-item"
                  onMouseEnter={() => setIsDropdownOpen(true)}
                  onMouseLeave={() => setIsDropdownOpen(false)}
                >
                  {/* Changed to Link */}
                  <Link to="/courses" className="header-link dropdown-toggle-link">
                    Courses
                    <span className={`dropdown-arrow ${isDropdownOpen ? 'open' : ''}`}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        width="1em"
                        height="1em"
                        className="chevron-icon"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                  </Link>
                  <DropdownMenu isOpen={isDropdownOpen} />
                </li>
              )}

              {/* Regular Links (Only render if name is NOT 'About' to avoid double link) */}
              {link.name !== 'About' && (
                  // Changed to Link
                  <Link to={link.url} className="header-link">{link.name}</Link>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* Right: Auth Buttons */}
      <div className="header-auth-buttons">
        {/* Changed button to Link, applied button classes */}
        <Link to="/login" className="auth-button login-button">
            Login
        </Link>
        {/* Changed button to Link, applied button classes */}
        <Link to="/signup" className="auth-button signup-button">
            Sign Up
        </Link>
      </div>
    </header>
  );
};

export default Header;
