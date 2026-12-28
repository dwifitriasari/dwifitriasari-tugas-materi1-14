import React, { useEffect, useState } from 'react';

export function CustomButton({ children, className = '', ...props }) {
  return <button type="button" className={`button ${className}`} {...props}>{children}</button>;
}

export default function SessionTimer() {
  const [detik, setDetik] = useState(0);
  const [aktif, setAktif] = useState(false);

  useEffect(() => {
    if (!aktif) return undefined;
    const interval = setInterval(() => setDetik(waktu => waktu + 1), 1000);
    return () => clearInterval(interval);
  }, [aktif]);

  const waktu = [Math.floor(detik / 60), detik % 60]
    .map(angka => String(angka).padStart(2, '0'))
    .join(':');

  function reset() {
    setAktif(false);
    setDetik(0);
  }

  return (
    <section className="timer-card" aria-label="Timer sesi belajar">
      <div className="timer-heading">
        <h2>Waktu sesi</h2>
        <span className={`timer-status${aktif ? ' is-running' : ''}`} aria-live="polite">
          {aktif ? 'Berjalan' : 'Berhenti'}
        </span>
      </div>
      <p className="timer-display"><output aria-label="Durasi sesi">{waktu}</output></p>
      <div className="timer-actions">
        <CustomButton className="start-button" disabled={aktif} onClick={() => setAktif(true)}>Mulai</CustomButton>
        <CustomButton className="pause-button" disabled={!aktif} onClick={() => setAktif(false)}>Jeda</CustomButton>
        <CustomButton className="reset-button" onClick={reset}>Reset</CustomButton>
      </div>
    </section>
  );
}
