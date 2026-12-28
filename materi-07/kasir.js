const katalog = [
  { nama: 'Roti', harga: 20000, tersedia: true },
  { nama: 'Susu', harga: 15000, tersedia: true },
  { nama: 'Teh', harga: 5000, tersedia: true },
  { nama: 'Nasi', harga: 18000, tersedia: true },
  { nama: 'Jus', harga: 12000, tersedia: false },
];
const keranjang = [];
const rupiah = nilai => 'Rp' + nilai.toLocaleString('id-ID');

function tambah(produk, input) {
  const teks = String(input).trim();
  if (teks === '') {
    console.log(`Input ${JSON.stringify(input)} ditolak: kuantitas tidak boleh kosong.`);
    return;
  }
  const jumlah = Number(teks);
  if (!Number.isFinite(jumlah)) {
    console.log(`Input ${JSON.stringify(input)} ditolak: bukan angka valid.`);
    return;
  }
  if (jumlah <= 0) {
    console.log(`Input ${JSON.stringify(input)} ditolak: kuantitas harus lebih dari 0.`);
    return;
  }
  if (!Number.isInteger(jumlah)) {
    console.log(`Input ${JSON.stringify(input)} ditolak: kuantitas tidak boleh pecahan.`);
    return;
  }
  keranjang.push({ ...produk, jumlah });
}

function cetakStruk(anggota) {
  const baris = keranjang.map(item => ({ ...item, total: item.harga * item.jumlah }));
  const subtotal = baris.reduce((jumlah, item) => jumlah + item.total, 0);
  const diskon = anggota && subtotal >= 50000 ? subtotal * 0.1 : 0;
  console.log('STRUK KANTIN');
  for (const item of baris) console.log(`${item.nama} x${item.jumlah}      ${rupiah(item.total)}`);
  console.log(`Subtotal     ${rupiah(subtotal)}`);
  console.log(`Diskon       ${rupiah(diskon)}`);
  console.log(`Total        ${rupiah(subtotal - diskon)}`);
}

tambah(katalog[0], '2');
tambah(katalog[1], '1');
cetakStruk(true);
console.log('\n--- Skenario 2: Nonanggota dengan keranjang sama ---');
cetakStruk(false);
console.log('\n--- Skenario 3: Hapus Susu (menggunakan splice) ---');
keranjang.splice(1, 1);
console.log('STRUK KANTIN');
for (const item of keranjang) console.log(`${item.nama} x${item.jumlah}      ${rupiah(item.harga * item.jumlah)}`);
const subtotalSetelahHapus = keranjang.reduce((jumlah, item) => jumlah + item.harga * item.jumlah, 0);
console.log(`Subtotal     ${rupiah(subtotalSetelahHapus)}`);
console.log('Diskon       Rp0');
console.log(`Total        ${rupiah(subtotalSetelahHapus)}`);
console.log('\n--- Skenario 4: Uji input tidak valid (kosong, abc, 0, -1, 1.5) ---');
for (const input of ['', 'abc', '0', '-1', '1.5']) tambah(katalog[0], input);
