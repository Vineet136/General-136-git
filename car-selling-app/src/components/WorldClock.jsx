import React, { useState, useEffect } from 'react';
import ClockCard from './ClockCard';
import './WorldClock.css';

const DEFAULT_ZONES = [
  { id: 'america-new_york', city: 'New York', country: 'United States', timezone: 'America/New_York', offset: 'EST/EDT', flag: '🗽' },
  { id: 'europe-london', city: 'London', country: 'United Kingdom', timezone: 'Europe/London', offset: 'GMT/BST', flag: '🎡' },
  { id: 'asia-tokyo', city: 'Tokyo', country: 'Japan', timezone: 'Asia/Tokyo', offset: 'JST +9', flag: '⛩️' },
  { id: 'australia-sydney', city: 'Sydney', country: 'Australia', timezone: 'Australia/Sydney', offset: 'AEST/AEDT', flag: '🦘' },
  { id: 'asia-dubai', city: 'Dubai', country: 'UAE', timezone: 'Asia/Dubai', offset: 'GST +4', flag: '🌆' },
  { id: 'america-los_angeles', city: 'Los Angeles', country: 'United States', timezone: 'America/Los_Angeles', offset: 'PST/PDT', flag: '🎬' },
];

const ALL_ZONES = [
  ...DEFAULT_ZONES,
  { id: 'europe-paris', city: 'Paris', country: 'France', timezone: 'Europe/Paris', offset: 'CET/CEST', flag: '🗼' },
  { id: 'asia-singapore', city: 'Singapore', country: 'Singapore', timezone: 'Asia/Singapore', offset: 'SGT +8', flag: '🦁' },
  { id: 'asia-mumbai', city: 'Mumbai', country: 'India', timezone: 'Asia/Kolkata', offset: 'IST +5:30', flag: '🕌' },
  { id: 'america-chicago', city: 'Chicago', country: 'United States', timezone: 'America/Chicago', offset: 'CST/CDT', flag: '🌆' },
  { id: 'america-toronto', city: 'Toronto', country: 'Canada', timezone: 'America/Toronto', offset: 'EST/EDT', flag: '🍁' },
  { id: 'europe-berlin', city: 'Berlin', country: 'Germany', timezone: 'Europe/Berlin', offset: 'CET/CEST', flag: '🐻' },
  { id: 'asia-hong_kong', city: 'Hong Kong', country: 'China', timezone: 'Asia/Hong_Kong', offset: 'HKT +8', flag: '🏙️' },
  { id: 'america-sao_paulo', city: 'São Paulo', country: 'Brazil', timezone: 'America/Sao_Paulo', offset: 'BRT -3', flag: '🌿' },
];

const formatTime = (date, timezone) => {
  try {
    const timeFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });

    const dateFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    const timeParts = timeFormatter.formatToParts(date);
    const hourVal = timeParts.find((p) => p.type === 'hour')?.value || '00';
    const minuteVal = timeParts.find((p) => p.type === 'minute')?.value || '00';
    const secondVal = timeParts.find((p) => p.type === 'second')?.value || '00';
    const periodVal = timeParts.find((p) => p.type === 'dayPeriod')?.value || '';

    return {
      time: `${hourVal}:${minuteVal}:${secondVal}`,
      period: periodVal.toUpperCase(),
      date: dateFormatter.format(date),
    };
  } catch {
    return { time: '--:--:--', period: '--', date: '---' };
  }
};

const WorldClock = () => {
  const [activeZones, setActiveZones] = useState(DEFAULT_ZONES);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedZone, setSelectedZone] = useState('');

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const availableToAdd = ALL_ZONES.filter(
    (z) => !activeZones.some((az) => az.id === z.id)
  );

  const handleAddZone = () => {
    if (!selectedZone) return;
    const zone = ALL_ZONES.find((z) => z.id === selectedZone);
    if (zone) {
      setActiveZones([...activeZones, zone]);
      setSelectedZone('');
    }
  };

  const handleRemoveZone = (id) => {
    setActiveZones(activeZones.filter((z) => z.id !== id));
  };

  return (
    <section className="world-clock-section" id="world-clock">
      <div className="world-clock-container">
        <div className="section-header">
          <p className="section-eyebrow">Live Time</p>
          <h2 className="section-title">World Clock</h2>
          <p className="section-subtitle">
            Current time in major cities around the globe — updated every second
          </p>
        </div>

        <div className="clock-controls">
          <div className="add-zone-wrapper">
            <select
              value={selectedZone}
              onChange={(e) => setSelectedZone(e.target.value)}
              className="zone-select"
              disabled={availableToAdd.length === 0}
            >
              <option value="">
                {availableToAdd.length === 0 ? 'All zones added' : '+ Add a city...'}
              </option>
              {availableToAdd.map((z) => (
                <option key={z.id} value={z.id}>
                  {z.flag} {z.city}, {z.country}
                </option>
              ))}
            </select>
            <button
              className="add-zone-btn"
              onClick={handleAddZone}
              disabled={!selectedZone}
            >
              Add
            </button>
          </div>
          <div className="clock-count">
            {activeZones.length} {activeZones.length === 1 ? 'timezone' : 'timezones'} active
          </div>
        </div>

        <div className="clocks-grid">
          {activeZones.map((zone) => (
            <ClockCard
              key={zone.id}
              zone={zone}
              time={formatTime(currentTime, zone.timezone)}
              onRemove={handleRemoveZone}
              removable={activeZones.length > 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorldClock;
