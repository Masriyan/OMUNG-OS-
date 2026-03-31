import React from 'react';

export default function AboutApp() {
  return (
    <div className="about-app">
      <div className="about-logo">OMUNG</div>
      <div className="about-version">v1.0.0</div>
      <div className="about-desc">
        <strong>Operating System Mungil</strong>
        <br /><br />
        A micro tiny operating system that fits in a single file.
        Copy it to a USB, email it, or host it anywhere — just open the file and your OS is ready.
        <br /><br />
        Features: File System • Terminal • Text Editor • Network Tools • Customizable Wallpapers
        <br /><br />
        <span style={{ color: 'var(--text-muted)', fontSize: '11px' }}>
          Built with ❤️ — 2026
        </span>
      </div>
    </div>
  );
}
