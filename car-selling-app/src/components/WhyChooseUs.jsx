import React from 'react';
import './WhyChooseUs.css';

const features = [
  {
    icon: '🏆',
    title: 'Certified Pre-Owned',
    description:
      'Every vehicle undergoes a rigorous 150-point inspection by certified technicians before hitting our lot.',
  },
  {
    icon: '💰',
    title: 'Best Price Guarantee',
    description:
      'We match any competitor\'s price. Found a better deal? We\'ll beat it — guaranteed.',
  },
  {
    icon: '📋',
    title: 'Easy Financing',
    description:
      'Flexible financing options with competitive rates. Get pre-approved in minutes with no credit impact.',
  },
  {
    icon: '🛡️',
    title: '24/7 Customer Support',
    description:
      'Our dedicated team is available around the clock to answer questions and assist with your purchase.',
  },
];

const WhyChooseUs = () => {
  return (
    <section className="why-section" id="why-us">
      <div className="why-container">
        <div className="section-header">
          <p className="section-eyebrow">Our Promise</p>
          <h2 className="section-title">Why Choose DriveLux?</h2>
          <p className="section-subtitle">
            We go above and beyond to make your car buying experience exceptional
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, idx) => (
            <div className="feature-card" key={idx}>
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
