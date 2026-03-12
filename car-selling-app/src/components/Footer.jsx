import React from 'react';
import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand-col">
          <div className="footer-logo">
            <span>🚗</span>
            <span className="footer-brand-name">DriveLux</span>
          </div>
          <p className="footer-tagline">
            Your trusted partner for premium pre-owned and new vehicles. Drive the dream.
          </p>
          <div className="social-links">
            <a href="#!" aria-label="Facebook" className="social-link">📘</a>
            <a href="#!" aria-label="Instagram" className="social-link">📸</a>
            <a href="#!" aria-label="Twitter" className="social-link">🐦</a>
            <a href="#!" aria-label="YouTube" className="social-link">▶️</a>
          </div>
        </div>

        <div className="footer-links-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#inventory">Inventory</a></li>
            <li><a href="#why-us">Why Choose Us</a></li>
            <li><a href="#testimonials">Reviews</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h4>Services</h4>
          <ul>
            <li><a href="#!">Car Financing</a></li>
            <li><a href="#!">Trade-In Valuation</a></li>
            <li><a href="#!">Extended Warranty</a></li>
            <li><a href="#!">Vehicle History</a></li>
            <li><a href="#!">Test Drive</a></li>
          </ul>
        </div>

        <div className="footer-contact-col">
          <h4>Contact Us</h4>
          <div className="footer-contact-items">
            <div className="footer-contact-item">
              <span>📍</span>
              <span>123 Auto Drive, Car City, CA 90210</span>
            </div>
            <div className="footer-contact-item">
              <span>📞</span>
              <span>+1 (800) DRIVE-LUX</span>
            </div>
            <div className="footer-contact-item">
              <span>✉️</span>
              <span>hello@drivelux.com</span>
            </div>
            <div className="footer-contact-item">
              <span>🕐</span>
              <span>Mon–Sat: 9AM–8PM</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {year} DriveLux Auto Group. All rights reserved.</p>
        <div className="footer-bottom-links">
          <a href="#!">Privacy Policy</a>
          <a href="#!">Terms of Service</a>
          <a href="#!">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
