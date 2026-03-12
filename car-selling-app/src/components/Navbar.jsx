import React, { useState } from 'react';
import './Navbar.css';

const Navbar = ({ showClock, setShowClock }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">🚗</span>
        <span className="brand-name">DriveLux</span>
      </div>

      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>

      <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
        <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
        <li><a href="#inventory" onClick={() => setMenuOpen(false)}>Inventory</a></li>
        <li><a href="#why-us" onClick={() => setMenuOpen(false)}>Why Us</a></li>
        <li><a href="#testimonials" onClick={() => setMenuOpen(false)}>Reviews</a></li>
        <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
        <li>
          <button
            className="clock-toggle-btn"
            onClick={() => { setShowClock(!showClock); setMenuOpen(false); }}
          >
            🕐 {showClock ? 'Hide Clock' : 'World Clock'}
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
