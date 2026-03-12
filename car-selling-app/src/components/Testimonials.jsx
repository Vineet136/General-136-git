import React from 'react';
import './Testimonials.css';

const testimonials = [
  {
    name: 'Michael Thompson',
    role: 'Business Owner',
    rating: 5,
    quote:
      'DriveLux made buying my BMW 3 Series an absolute pleasure. The team was professional, transparent, and the financing was a breeze. Highly recommend!',
    avatar: '👨‍💼',
  },
  {
    name: 'Sarah Johnson',
    role: 'Marketing Manager',
    rating: 5,
    quote:
      'I found my dream Mercedes C-Class here. The price was better than any other dealer in town, and the entire process took less than 2 hours. Amazing service!',
    avatar: '👩‍💼',
  },
  {
    name: 'David Chen',
    role: 'Software Engineer',
    rating: 5,
    quote:
      'The certified pre-owned process gave me complete confidence. My Audi A4 was in perfect condition and came with full service history. Couldn\'t be happier.',
    avatar: '👨‍💻',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Teacher',
    rating: 4,
    quote:
      'Great selection and honest pricing. The staff helped me find the perfect Honda Civic within my budget. Very happy with my purchase!',
    avatar: '👩‍🏫',
  },
];

const Stars = ({ count }) => (
  <div className="stars">
    {Array.from({ length: 5 }).map((_, i) => (
      <span key={i} className={i < count ? 'star filled' : 'star'}>★</span>
    ))}
  </div>
);

const Testimonials = () => {
  return (
    <section className="testimonials-section" id="testimonials">
      <div className="testimonials-container">
        <div className="section-header">
          <p className="section-eyebrow">Customer Reviews</p>
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-subtitle">
            Don't just take our word for it — hear from our happy customers
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t, idx) => (
            <div className="testimonial-card" key={idx}>
              <div className="quote-mark">"</div>
              <p className="testimonial-quote">{t.quote}</p>
              <div className="testimonial-footer">
                <div className="testimonial-author">
                  <span className="author-avatar">{t.avatar}</span>
                  <div>
                    <div className="author-name">{t.name}</div>
                    <div className="author-role">{t.role}</div>
                  </div>
                </div>
                <Stars count={t.rating} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
