import React, { useState, useEffect } from 'react';

export default function Taskbar({ windows, activeWindowId, startMenuOpen, onToggleStart, onClickApp }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      );
    };
    update();
    const interval = setInterval(update, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="taskbar">
      <div
        className={`taskbar-start ${startMenuOpen ? 'active' : ''}`}
        onClick={(e) => { e.stopPropagation(); onToggleStart(); }}
      >
        💎
      </div>
      <div className="taskbar-apps">
        {windows.map((win) => (
          <div
            key={win.id}
            className={`taskbar-app ${activeWindowId === win.id ? 'active' : ''}`}
            onClick={() => onClickApp(win.id)}
          >
            <span className="taskbar-app-icon">{win.icon}</span>
            <span>{win.title}</span>
          </div>
        ))}
      </div>
      <div className="taskbar-tray">
        <span className="taskbar-clock">{time}</span>
      </div>
    </div>
  );
}
