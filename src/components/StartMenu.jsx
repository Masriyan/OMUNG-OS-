import React from 'react';

export default function StartMenu({ apps, onOpenApp }) {
  return (
    <div className="start-menu" onClick={(e) => e.stopPropagation()}>
      <div className="start-menu-header">
        <div className="start-menu-title">OMUNG</div>
        <div className="start-menu-version">v1.0.0 — Operating System Mungil</div>
      </div>
      <div className="start-menu-apps">
        {Object.entries(apps).map(([id, app]) => (
          <div
            key={id}
            className="start-menu-item"
            onClick={() => onOpenApp(id)}
          >
            <div className="start-menu-item-icon">{app.icon}</div>
            <div className="start-menu-item-name">{app.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
