import React, { createContext, useContext, useState } from 'react';
import useContacts from './useContacts.js';

const Tema = createContext(null);
const kosong = { nama: '', email: '', kategori: 'Teman' };

function Header() {
  const { gelap, setGelap } = useContext(Tema);
  return (
    <header className="panel panel-header">
      <div>
        <h1>Buku Kontak</h1>
        <p>Kelola daftar relasi dan kontak penting secara lokal.</p>
      </div>
      <button className="theme-button" aria-pressed={gelap} onClick={() => setGelap(value => !value)}>
        Mode {gelap ? 'terang' : 'gelap'}
      </button>
    </header>
  );
}

function ContactList({ state, edit, hapus }) {
  if (state.status === 'loading') {
    return <section className="panel contact-panel"><h2>Daftar Kontak</h2><p role="status">Memuat kontak…</p></section>;
  }
  if (state.status === 'error') {
    return <section className="panel contact-panel"><h2>Daftar Kontak</h2><p role="alert">Gagal memuat kontak.</p><button className="primary-button" onClick={state.retry}>Coba lagi</button></section>;
  }
  if (state.contacts.length === 0) {
    return <section className="panel contact-panel"><h2>Daftar Kontak (0)</h2><p className="empty-state">Belum ada kontak.</p></section>;
  }
  return (
    <section className="panel contact-panel">
      <h2>Daftar Kontak ({state.contacts.length})</h2>
      <ul className="contact-list">
        {state.contacts.map(item => (
          <li className="contact-card" key={item.id}>
            <div className="contact-info">
              <h3>{item.nama} <span className="category-badge">{item.kategori}</span></h3>
              <p>{item.email}</p>
              <small>ID: {item.id}</small>
            </div>
            <div className="contact-actions">
              <button className="edit-button" onClick={() => edit(item)}>Edit</button>
              <button className="delete-button" onClick={() => hapus(item.id)}>Hapus</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function App() {
  const [gelap, setGelap] = useState(false);
  const [form, setForm] = useState(kosong);
  const [error, setError] = useState('');
  const state = useContacts();

  function reset() { setForm(kosong); setError(''); }
  function ubah(event) {
    const { name, value } = event.target;
    setForm(data => ({ ...data, [name]: value }));
  }
  function simpan(event) {
    event.preventDefault();
    const nama = form.nama.trim();
    const email = form.email.trim();
    if (!nama) return setError('Nama wajib diisi.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError('Email tidak valid.');
    state.dispatch({ type: form.id ? 'edit' : 'add', contact: { ...form, id: form.id ?? crypto.randomUUID(), nama, email } });
    reset();
  }
  function hapus(id) {
    state.dispatch({ type: 'remove', id });
    if (form.id === id) reset();
  }

  return (
    <Tema.Provider value={{ gelap, setGelap }}>
      <main className={`app-shell${gelap ? ' dark' : ''}`}>
        <Header />
        {state.status === 'success' && (
          <form className="panel contact-form" onSubmit={simpan} noValidate>
            <h2>{form.id ? 'Edit Kontak' : 'Tambah Kontak Baru'}</h2>
            <div className="field-grid">
              <label>Nama<input name="nama" value={form.nama} onChange={ubah} placeholder="Nama lengkap" /></label>
              <label>Email<input name="email" type="email" value={form.email} onChange={ubah} placeholder="nama@example.com" /></label>
              <label>Kategori<select name="kategori" value={form.kategori} onChange={ubah}><option>Teman</option><option>Kampus</option><option>Lainnya</option></select></label>
            </div>
            {error && <p className="form-error" role="alert">{error}</p>}
            <div className="form-actions">
              <button className="primary-button" type="submit">Simpan</button>
              {form.id && <button className="cancel-button" type="button" onClick={reset}>Batal</button>}
            </div>
          </form>
        )}
        <ContactList state={state} edit={item => { setForm(item); setError(''); }} hapus={hapus} />
      </main>
    </Tema.Provider>
  );
}
