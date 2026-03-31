import React from 'react';

const DESKTOP_ICONS = [
  { id: 'explorer', icon: '📁', label: 'Files' },
  { id: 'terminal', icon: '⌨️', label: 'Terminal' },
  { id: 'editor', icon: '📝', label: 'Editor' },
  { id: 'network', icon: '🌐', label: 'Network' },
  { id: 'settings', icon: '⚙️', label: 'Settings' },
  { id: 'about', icon: '💎', label: 'About' },
];

export default function Desktop({ style, onContextMenu, onOpenApp }) {
  return (
    <div className="desktop" style={style} onContextMenu={onContextMenu}>
      <div className="desktop-icons">
        {DESKTOP_ICONS.map((icon) => (
          <div
            key={icon.id}
            className="desktop-icon"
            onDoubleClick={() => onOpenApp(icon.id)}
          >
            <div className="desktop-icon-img">{icon.icon}</div>
            <div className="desktop-icon-label">{icon.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
