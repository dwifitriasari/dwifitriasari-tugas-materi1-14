import React, { Component, useState } from "react";
import MentorCard from "./components/MentorCard.jsx";
import SessionTimer, { CustomButton } from "./components/SessionTimer.jsx";

class Salam extends Component {
  render() {
    return (
      <section className="welcome" aria-label="Sapaan">
        <h2>Halo, peserta!</h2>
        <p>Selamat datang di sesi pendampingan belajar.</p>
      </section>
    );
  }
}

export default function App() {
  const [tampil, setTampil] = useState(true);

  return (
    <main className="dashboard">
      <header className="page-header">
        <h1>Panel Sesi Belajar</h1>
      </header>

      <Salam />

      <section className="mentor-grid" aria-label="Daftar mentor">
        <MentorCard
          nama="Dwi"
          topik="HTML/CSS"
          jadwal="Senin & Rabu, 19.00 WIB"
          warna="#2864f0"
        />
        <MentorCard
          nama="Pucha"
          topik="JavaScript"
          jadwal="Selasa & Kamis, 19.30 WIB"
          warna="#079b8f"
        />
      </section>

      <div className="timer-toggle-row">
        <CustomButton
          className="visibility-button"
          aria-expanded={tampil}
          onClick={() => setTampil((nilai) => !nilai)}
        >
          {tampil ? "Sembunyikan" : "Tampilkan"} timer
        </CustomButton>
      </div>

      {tampil && <SessionTimer />}
    </main>
  );
}
