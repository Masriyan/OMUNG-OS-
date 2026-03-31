import React from 'react';

export default function ContextMenu({ x, y, items }) {
  // Ensure menu doesn't overflow viewport
  const style = {
    left: Math.min(x, window.innerWidth - 200),
    top: Math.min(y, window.innerHeight - items.length * 36 - 20),
  };

  return (
    <div className="context-menu" style={style}>
      {items.map((item, i) =>
        item.divider ? (
          <div key={i} className="context-menu-divider" />
        ) : (
          <div
            key={i}
            className="context-menu-item"
            onClick={(e) => { e.stopPropagation(); item.action?.(); }}
          >
            {item.label}
          </div>
        )
      )}
    </div>
  );
}
