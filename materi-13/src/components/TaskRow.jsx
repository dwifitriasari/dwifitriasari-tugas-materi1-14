import React, { memo } from 'react';

export default memo(function TaskRow({ tugas, ubahStatus }) {
  return (
    <li className={`task-row${tugas.selesai ? ' is-done' : ''}`}>
      <span className="task-marker" aria-hidden="true">{tugas.selesai ? '✓' : '○'}</span>
      <span className="task-name">{tugas.selesai ? <s>{tugas.judul}</s> : tugas.judul}</span>
      <button
        className="status-button"
        type="button"
        aria-pressed={tugas.selesai}
        onClick={() => ubahStatus(tugas.id)}
      >
        {tugas.selesai ? 'Aktifkan' : 'Selesai'}
      </button>
    </li>
  );
});
