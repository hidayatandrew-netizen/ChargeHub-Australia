import React, { useState, useEffect } from 'react';
import '../styles/DigitalClock.css';

const DigitalClock = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeZones = [
    { name: 'Sydney (AEDT)', zone: 'Australia/Sydney' },
    { name: 'Melbourne (AEDT)', zone: 'Australia/Melbourne' },
    { name: 'Brisbane (AEST)', zone: 'Australia/Brisbane' },
    { name: 'Perth (AWST)', zone: 'Australia/Perth' },
    { name: 'Auckland (NZDT)', zone: 'Pacific/Auckland' },
    { name: 'London (GMT)', zone: 'Europe/London' },
    { name: 'New York (EST)', zone: 'America/New_York' },
    { name: 'Tokyo (JST)', zone: 'Asia/Tokyo' },
    { name: 'Dubai (GST)', zone: 'Asia/Dubai' },
    { name: 'Singapore (SGT)', zone: 'Asia/Singapore' }
  ];

  const getTimeInZone = (timeZone) => {
    const formatter = new Intl.DateTimeFormat('en-AU', {
      timeZone: timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
    return formatter.format(currentTime);
  };

  const getDateInZone = (timeZone) => {
    const formatter = new Intl.DateTimeFormat('en-AU', {
      timeZone: timeZone,
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
    return formatter.format(currentTime);
  };

  return (
    <div className="digital-clock-container">
      <div className="clock-header">
        <h1>⏰ World Clock</h1>
        <p className="clock-subtitle">Current Time Across Time Zones</p>
      </div>

      <div className="clock-grid">
        {timeZones.map((tz, index) => (
          <div key={index} className="clock-card">
            <div className="clock-zone-name">{tz.name}</div>
            <div className="clock-time">
              {getTimeInZone(tz.zone)}
            </div>
            <div className="clock-date">
              {getDateInZone(tz.zone)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DigitalClock;
