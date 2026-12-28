import React from 'react';

export default function MentorCard({ nama, topik, jadwal, warna }) {
  return (
    <article className="mentor-card" style={{ '--mentor-color': warna }}>
      <span className="mentor-badge">MENTOR</span>
      <h2>{nama}</h2>
      <p className="mentor-topic">Keahlian: {topik}</p>
      <p className="mentor-schedule">Jadwal: {jadwal}</p>
    </article>
  );
}
