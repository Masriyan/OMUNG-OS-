import React, { useEffect, useState } from 'react';

export default function BootScreen({ onDone }) {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFadeOut(true), 3000);
    const done = setTimeout(onDone, 3800);
    return () => { clearTimeout(timer); clearTimeout(done); };
  }, [onDone]);

  return (
    <div className={`boot-screen ${fadeOut ? 'fade-out' : ''}`}>
      <div className="boot-logo">OMUNG</div>
      <div className="boot-subtitle">Operating System Mungil</div>
      <div className="boot-loader">
        <div className="boot-loader-bar" />
      </div>
    </div>
  );
}
