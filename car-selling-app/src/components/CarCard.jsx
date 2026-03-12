import React from 'react';
import './CarCard.css';

const CarCard = ({ car }) => {
  return (
    <div className="car-card">
      <div className="car-image-wrapper">
        <div className="car-emoji">{car.emoji}</div>
        <div className="car-badge">{car.condition}</div>
      </div>
      <div className="car-info">
        <div className="car-header">
          <h3 className="car-name">{car.name}</h3>
          <span className="car-year">{car.year}</span>
        </div>
        <div className="car-details">
          <span className="car-detail">🛣️ {car.mileage}</span>
          <span className="car-detail">⛽ {car.fuel}</span>
          <span className="car-detail">⚙️ {car.transmission}</span>
        </div>
        <div className="car-footer">
          <div className="car-price">
            <span className="price-label">Price</span>
            <span className="price-value">{car.price}</span>
          </div>
          <button className="view-btn">View Details</button>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
