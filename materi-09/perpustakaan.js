class Buku {
  #dipinjam = false;
  constructor(kode, judul) {
    if (!Buku.kodeValid(kode)) throw new Error(`Kode buku "${kode}" tidak valid (harus berformat BK-001).`);
    this.kode = kode;
    this.judul = judul;
  }
  static kodeValid(kode) { return /^BK-\d{3}$/.test(kode); }
  pinjam() {
    if (this.#dipinjam) return `[${this.kode}] Ditolak: "${this.judul}" sedang dipinjam.`;
    this.#dipinjam = true;
    return `[${this.kode}] Peminjaman "${this.judul}" berhasil (maksimal ${this.durasi()} hari).`;
  }
  kembali() {
    if (!this.#dipinjam) return `[${this.kode}] Ditolak: "${this.judul}" belum dipinjam (masih tersedia).`;
    this.#dipinjam = false;
    return `[${this.kode}] Pengembalian "${this.judul}" berhasil.`;
  }
  durasi() { return 0; }
  ringkasan() { return `${this.kode} | ${this.judul} | Batas: ${this.durasi()} hari | Status: Tersedia`; }
}
class BukuFisik extends Buku { durasi() { return 7; } }
class BukuDigital extends Buku { durasi() { return 3; } }

console.log('--- Uji Validasi Kode Buku ---');
console.log('Validasi BK-001:', Buku.kodeValid('BK-001'));
console.log('Validasi ABC:', Buku.kodeValid('ABC'));
try {
  new BukuFisik('ABC', 'Kode Tidak Valid');
} catch (error) {
  console.log('Error pembuatan instance:', error.message);
}

const buku1 = new BukuFisik('BK-001', 'Pemrograman Web Modern');
const buku2 = new BukuFisik('BK-002', 'Struktur Data & Algoritma');
const buku3 = new BukuDigital('BK-003', 'Panduan Praktis React');
console.log('\n--- Ringkasan Koleksi (Polimorfisme) ---');
for (const buku of [buku1, buku2, buku3]) console.log(buku.ringkasan());

console.log('\n--- Uji Pengembalian Buku yang Belum Dipinjam ---');
console.log(buku1.kembali());

console.log('\n--- Uji Peminjaman Ganda ---');
console.log(buku1.pinjam());
console.log(buku1.pinjam());
console.log(buku3.pinjam());

console.log('\n--- Uji Pengembalian lalu Pinjam Ulang ---');
console.log(buku1.kembali());
console.log(buku1.pinjam());

console.log('\n--- Uji Referensi Prototype ---');
console.log('buku1.pinjam === buku2.pinjam:', buku1.pinjam === buku2.pinjam);
console.log('buku1.pinjam === Buku.prototype.pinjam:', buku1.pinjam === Buku.prototype.pinjam);
