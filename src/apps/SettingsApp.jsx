import React from 'react';

const WALLPAPERS = [
  { id: 'default', label: 'Deep Space', gradient: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)' },
  { id: 'ocean', label: 'Ocean', gradient: 'linear-gradient(135deg, #0c3547, #1a6b7a, #2d8f9f)' },
  { id: 'sunset', label: 'Sunset', gradient: 'linear-gradient(135deg, #1a0a2e, #5c2d91, #b74f6f)' },
  { id: 'forest', label: 'Forest', gradient: 'linear-gradient(135deg, #0a1f0a, #1a4a1a, #2d6b2d)' },
  { id: 'ember', label: 'Ember', gradient: 'linear-gradient(135deg, #1f0a0a, #6b1a1a, #b73a2d)' },
  { id: 'aurora', label: 'Aurora', gradient: 'linear-gradient(135deg, #0a1a2e, #1a4a6b, #2dd4bf, #7c3aed)' },
];

export default function SettingsApp({ wallpaper, setWallpaper }) {
  return (
    <div className="settings-app">
      <div className="settings-section">
        <div className="settings-section-title">🎨 Wallpaper</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
          {WALLPAPERS.map((wp) => (
            <div
              key={wp.id}
              onClick={() => setWallpaper(wp.id)}
              style={{
                cursor: 'pointer',
                borderRadius: '10px',
                overflow: 'hidden',
                border: wallpaper === wp.id ? '2px solid var(--accent-primary)' : '2px solid transparent',
                transition: 'var(--transition-fast)',
              }}
            >
              <div
                style={{
                  height: '60px',
                  background: wp.gradient,
                  borderRadius: '8px',
                }}
              />
              <div style={{ padding: '6px', fontSize: '11px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                {wp.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-title">ℹ️ System Info</div>
        <div className="settings-row">
          <span className="settings-label">OS</span>
          <span style={{ fontSize: '13px' }}>OMUNG v1.0.0</span>
        </div>
        <div className="settings-row">
          <span className="settings-label">Platform</span>
          <span style={{ fontSize: '13px' }}>{navigator.platform}</span>
        </div>
        <div className="settings-row">
          <span className="settings-label">Browser</span>
          <span style={{ fontSize: '13px' }}>{navigator.userAgent.split(' ').pop()}</span>
        </div>
        <div className="settings-row">
          <span className="settings-label">Screen</span>
          <span style={{ fontSize: '13px' }}>{window.screen.width}x{window.screen.height}</span>
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-title">💾 Storage</div>
        <div className="settings-row">
          <span className="settings-label">Filesystem Data</span>
          <span style={{ fontSize: '13px' }}>
            {((localStorage.getItem('omung_fs') || '').length / 1024).toFixed(1)} KB used
          </span>
        </div>
        <div style={{ marginTop: '8px' }}>
          <button
            className="file-explorer-btn"
            style={{ borderColor: 'rgba(239,68,68,0.3)', color: 'var(--danger)' }}
            onClick={() => {
              if (confirm('This will reset OMUNG to factory defaults. Continue?')) {
                localStorage.clear();
                window.location.reload();
              }
            }}
          >
            🔄 Factory Reset
          </button>
        </div>
      </div>
    </div>
  );
}
