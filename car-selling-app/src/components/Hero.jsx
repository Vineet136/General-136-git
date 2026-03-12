import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <p className="hero-tagline">Premium Auto Dealership</p>
        <h1 className="hero-headline">Find Your<br /><span className="highlight">Dream Car</span></h1>
        <p className="hero-subheadline">
          Explore our exclusive collection of certified pre-owned and new vehicles.
          Drive the car you've always wanted at a price you'll love.
        </p>
        <div className="hero-buttons">
          <a href="#inventory" className="btn btn-primary">Browse Inventory</a>
          <a href="#contact" className="btn btn-outline">Get a Quote</a>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">500+</span>
            <span className="stat-label">Cars Available</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-number">10K+</span>
            <span className="stat-label">Happy Customers</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-number">15+</span>
            <span className="stat-label">Years of Service</span>
          </div>
        </div>
      </div>
      <div className="hero-scroll-indicator">
        <span>Scroll Down</span>
        <div className="scroll-arrow">↓</div>
      </div>
    </section>
  );
};

export default Hero;
