import React, { useCallback, useMemo, useRef, useState } from 'react';
import TaskRow from './components/TaskRow.jsx';

export default function App() {
  const [tugas, setTugas] = useState([]);
  const [judul, setJudul] = useState('');
  const [cari, setCari] = useState('');
  const input = useRef(null);
  const nomor = useRef(0);
  const hasil = useMemo(() => {
    const kataKunci = cari.trim().toLocaleLowerCase('id');
    return tugas.filter(item => item.judul.toLocaleLowerCase('id').includes(kataKunci));
  }, [tugas, cari]);
  const ubahStatus = useCallback(id => {
    setTugas(data => data.map(item => item.id === id ? { ...item, selesai: !item.selesai } : item));
  }, []);

  function tambah(teks) {
    const item = { id: ++nomor.current, judul: teks, selesai: false };
    setTugas(data => [...data, item]);
  }

  function kirim(event) {
    event.preventDefault();
    const teks = judul.trim();
    if (!teks) return;
    tambah(teks);
    setJudul('');
    input.current?.focus();
  }

  function tambahContoh() {
    for (const contoh of ['Latihan DOM', 'Belajar React Hooks', 'Rangkuman CSS Grid']) tambah(contoh);
  }

  return (
    <main className="task-panel">
      <header className="task-header">
        <h1>Pengelola Tugas</h1>
        <p>Kelola target belajar harian dengan pencarian cepat.</p>
      </header>

      <form className="task-form" onSubmit={kirim}>
        <input
          ref={input}
          value={judul}
          onChange={event => setJudul(event.target.value)}
          placeholder="Tulis judul tugas belajar..."
          aria-label="Judul tugas belajar"
        />
        <button className="add-button" type="submit">Tambah</button>
        <button className="sample-button" type="button" onClick={tambahContoh}>Tambah 3 contoh</button>
      </form>

      <label className="search-box">
        <strong>Cari</strong>
        <input value={cari} onChange={event => setCari(event.target.value)} placeholder="Ketik kata kunci (misal: dom)..." />
      </label>

      <p className="task-count" aria-live="polite">Total {tugas.length} tugas tersimpan.</p>

      {tugas.length === 0 ? (
        <p className="empty-state">Belum ada tugas belajar. Tambahkan tugas baru atau klik ”Tambah 3 contoh”.</p>
      ) : hasil.length === 0 ? (
        <p className="empty-state" role="status">Tidak ada tugas yang cocok.</p>
      ) : (
        <ul className="task-list" aria-label="Daftar tugas">
          {hasil.map(item => <TaskRow key={item.id} tugas={item} ubahStatus={ubahStatus} />)}
        </ul>
      )}
    </main>
  );
}
