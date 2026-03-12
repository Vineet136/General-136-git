import React from 'react';
import './ClockCard.css';

const ClockCard = ({ zone, time, onRemove, removable }) => {
  return (
    <div className="clock-card">
      {removable && (
        <button
          className="remove-btn"
          onClick={() => onRemove(zone.id)}
          aria-label={`Remove ${zone.city}`}
        >
          ×
        </button>
      )}
      <div className="clock-city-flag">{zone.flag}</div>
      <div className="clock-city">{zone.city}</div>
      <div className="clock-country">{zone.country}</div>
      <div className="clock-time">{time.time}</div>
      <div className="clock-period">{time.period}</div>
      <div className="clock-date">{time.date}</div>
      <div className="clock-offset">{zone.offset}</div>
    </div>
  );
};

export default ClockCard;
