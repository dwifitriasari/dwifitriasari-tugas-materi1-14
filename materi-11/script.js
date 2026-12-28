const form = document.querySelector('form');
const daftar = document.querySelector('ul');
const judul = form.elements.judul;
const kosong = document.querySelector('#kosong');
const aktif = document.querySelector('#aktif');

function perbarui() {
  const jumlahAktif = daftar.querySelectorAll('li:not(.selesai)').length;
  aktif.textContent = `${jumlahAktif} item aktif`;
  kosong.hidden = daftar.children.length > 0;
  daftar.hidden = daftar.children.length === 0;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const isi = judul.value.trim();
  if (!isi) {
    judul.focus();
    return;
  }

  const item = document.createElement('li');
  const tanda = document.createElement('span');
  const teks = document.createElement('span');
  const aksi = document.createElement('div');
  const ubah = document.createElement('button');
  const hapus = document.createElement('button');

  item.className = 'check-item';
  tanda.className = 'item-mark';
  tanda.setAttribute('aria-hidden', 'true');
  teks.className = 'item-text';
  teks.textContent = isi;
  aksi.className = 'item-actions';
  ubah.className = 'toggle-button';
  ubah.type = 'button';
  ubah.textContent = 'Selesai';
  ubah.setAttribute('aria-pressed', 'false');
  hapus.className = 'delete-button';
  hapus.type = 'button';
  hapus.textContent = 'Hapus';

  ubah.addEventListener('click', () => {
    const selesai = item.classList.toggle('selesai');
    tanda.textContent = selesai ? '✓' : '○';
    ubah.textContent = selesai ? 'Aktifkan' : 'Selesai';
    ubah.setAttribute('aria-pressed', String(selesai));
    perbarui();
  });
  hapus.addEventListener('click', () => {
    item.remove();
    perbarui();
  });

  tanda.textContent = '○';
  aksi.append(ubah, hapus);
  item.append(tanda, teks, aksi);
  daftar.append(item);
  form.reset();
  judul.focus();
  perbarui();
});

perbarui();
