# Praktik Pengembangan Web Modern UNAMA Batch 2

- **Nama:** Dwi Fitria Sari
- **NIM:** 8040230323
- **Kelas:** 07PS1

## Materi 01 - Profil Mahasiswa

Buka [index.html](materi-01/index.html) di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Muat profil |Seluruh elemen struktur semantik HTML, identitas, dan daftar tampil lengkap |
| Periksa tautan dan struktur heading | Hierarki heading berurutan dan tautan navigasi berfungsi normal |

[Bukti tampilan](materi-01/bukti/Tampilan.png)

## Materi 02 - Pendaftaran Workshop

Buka [index.html](materi-02/index.html) di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Submit form dengan input wajib kosong | Browser menahan pengiriman dan menampilkan peringatan validasi HTML5 |
| Isi seluruh field dengan format valid lalu kirim | Form tervalidasi tanpa error dan seluruh atribut label terhubung ke input |

[Bukti tampilan 1](materi-02/bukti/Tampilan1.png)
[Bukti tampilan 2](materi-02/bukti/Tampilan2.png)
[Bukti ucapan terima kasih](materi-02/bukti/Terimakasih.png)

## Materi 03 - Kartu Profil Mentor

Buka [index.html](materi-03/index.html) di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Muat halaman kartu profil | Tipografi, warna, jarak padding/margin, dan border kartu tampil rapi |
|Arahkan kursor (hover) ke tombol aksi |Efek transisi warna tombol aktif dengan kontras teks yang jelas |

[Bukti tampilan](materi-03/bukti/Tampilan.png)

## Materi 04 - Galeri Proyek Responsif

Buka [index.html](materi-04/index.html) di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Ubah lebar layar ke ukuran desktop dan mobile | Susunan grid kartu menyesuaikan otomatis tanpa horizontal scroll |
| Periksa posisi header dan jarak antar kartu |Navigasi sejajar rapi menggunakan Flexbox dan Grid|

[Bukti tampilan1](materi-04/bukti/Tampilan1.png)
[Bukti tampilan2](materi-04/bukti/Tampilan2.png)

## Materi 05 - Katalog Kelas

Dari folder `materi-05`, jalankan `npm ci` lalu `npm start`. Biarkan proses berjalan dan buka [src/index.html](materi-05/src/index.html) setelah CSS terbentuk.

| Skenario uji | Hasil aktual |
| --- | --- |
| Jalankan build Tailwind CSS | File output CSS terkompilasi tanpa error dan utilitas styling diterapkan|
| Muat halaman katalog kelas | Daftar kartu kelas tampil responsif dengan badge kategori yang rapi|

[Bukti tampilan1](materi-05/bukti/Tampilan1.png)
[Bukti tampilan2](materi-05/bukti/Tampilan2.png)

## Materi 06 - Form Pendaftaran Terang dan Gelap

Dari folder `materi-06`, jalankan `npm ci` lalu `npm start`. Biarkan proses berjalan dan buka [src/index.html](materi-06/src/index.html) setelah CSS terbentuk.

| Skenario uji | Hasil aktual |
| --- | --- |
|Muat halaman portal di desktop dan mobile| Layout multi-bagian dan komponen kartu tampil proporsional di semua ukuran layar|
| Periksa interaksi tombol dan status hover | Seluruh state hover dan fokus tombol merespons dengan baik|

[Bukti tampilan1](materi-06/bukti/Tampilan1.png)
[Bukti tampilan2](materi-06/bukti/Tampilan2.png)
[Bukti tampilan3](materi-06/bukti/Tampilan3.png)

## Materi 07 - Kasir Kantin

Dari folder `materi-07`, jalankan `node kasir.js`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Pembeli anggota dengan subtotal Rp55.000 (Roti 2, Susu 1) | Diskon Rp5.500 dan total Rp49.500 |
| Pembeli nonanggota dengan subtotal Rp55.000, lalu Susu dihapus| Total nonanggota Rp55.000; setelah Susu dihapus menjadi Rp40.000; input tidak valid ("", "abc", 0, -1, 1.5) ditolak|

[Bukti tampilan](materi-07/bukti/Tampilan.png)

## Materi 08 - Penghitung Tiket

Dari folder `materi-08`, jalankan `node tiket.js`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Sesi A (kuota 5) dipesan 2 tiket, lalu dicoba pesan 4 tiket | Sisa A dan B sama-sama 3. Pesanan empat tiket ditolak dan sisa A tetap 3. |
| Panggil fungsi sebelum definisi | Function declaration berhasil dan function expression menghasilkan ReferenceError yang tertangani. |

[Bukti tampilan](materi-08/bukti/Tampilan.png)

## Materi 09 - Peminjaman Buku

Dari folder `materi-09`, jalankan `node perpustakaan.js`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Periksa kode buku dan durasi | BK-001 valid, ABC tidak valid. Durasi fisik 7 hari dan digital 3 hari. |
| Kembalikan, pinjam dua kali, kembalikan, lalu pinjam ulang | Pengembalian awal dan peminjaman ganda ditolak. Pinjam ulang berhasil dan referensi method prototype sama. |

[Bukti tampilan](materi-09/bukti/Tampilan.png)

## Materi 10 - Pencarian Pengguna

Dari folder `materi-10`, jalankan `node pengguna.js 1`.

- **Fetch berhasil.** Jalankan `node pengguna.js 1`.
- **Gangguan request.** Jalankan `node pengguna.js 1 --offline`.
- **ID tidak ditemukan atau tidak valid.** Jalankan `node pengguna.js 9999` atau `node pengguna.js abc`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Jalankan `node pengguna.js 1` | Nama Nadia Putri dan email nadia@example.com tampil, diikuti pesan pencarian selesai. |
| Coba ID 9999, abc, dan mode `--offline` | Masing-masing tampil sebagai pengguna tidak ditemukan, ID tidak valid, dan gangguan jaringan. |

[Bukti tampilan1](materi-10/bukti/Tampilan1.png)
[Bukti tampilan2](materi-10/bukti/Tampilan2.png)
[Bukti tampilan3](materi-10/bukti/Tampilan3.png)

## Materi 11 - Checklist Workshop

Buka [index.html](materi-11/index.html) di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Muat halaman awal dan submit spasi saja |Menampilkan 0 item aktif dan pesan daftar kosong; input spasi saja ditolak dan jumlah tetap 0 |
| Tambah dua item, ubah status selesai/aktif, lalu hapus semua | Penghitung aktif berubah mengikuti status, atribut aria-pressed berganti true/false, dan pesan kosong muncul kembali saat semua dihapus|

[Bukti tampilan1](materi-11/bukti/Tampilan1.png)
[Bukti tampilan2](materi-11/bukti/Tampilan2.png)

## Materi 12 - Panel Sesi Belajar

Dari folder `materi-12`, jalankan `npm ci` lalu `npm run dev`. Buka alamat lokal yang dicetak Vite.

| Skenario uji | Hasil aktual |
| --- | --- |
| Mulai lalu jeda | Timer mencapai 00:01, Mulai nonaktif saat berjalan, dan angka tetap setelah jeda. |
| Reset dan tampilkan ulang | Timer kembali ke 00:00 dalam kondisi berhenti. |

[Bukti tampilan1](materi-12/bukti/Tampilan1.png)
[Bukti tampilan2](materi-12/bukti/Tampilan2.png)

## Materi 13 - Pengelola Tugas

Dari folder `materi-13`, jalankan `npm ci` lalu `npm run dev`. Buka alamat lokal yang dicetak Vite.

| Skenario uji | Hasil aktual |
| --- | --- |
| Tambah 1 tugas manual lalu klik Tambah 3 contoh | Kursor kembali fokus ke input setelah tambah manual; klik Tambah 3 contoh menambah 3 tugas baru sekaligus dengan ID unik sehingga total menjadi 4 |
| Cari kata kunci DOM dan dom, serta tandai satu tugas selesai |Pencarian DOM dan dom menampilkan hasil yang sama (Filter menampilkan 1 hasil.), dan menandai selesai hanya mengubah baris terkait |

[Bukti tampilan1](materi-13/bukti/Tampilan1.png)
[Bukti tampilan2](materi-13/bukti/Tampilan2.png)
[Bukti tampilan3](materi-13/bukti/Tampilan3.png)

## Materi 14 - Buku Kontak

Dari folder `materi-14`, jalankan `npm ci` lalu `npm run dev`. Buka alamat lokal yang dicetak Vite.

- **Fetch berhasil.** Pastikan `public/contacts.json` berisi array kontak valid, lalu muat ulang halaman.
- **Fetch gagal dan coba lagi.** Di DevTools, blokir permintaan `contacts.json` dari tab Network, lalu muat ulang. Buka blokir, lalu klik **Coba lagi**.
- **Daftar kosong.** Ubah sementara isi fixture menjadi `[]`, lalu muat ulang dan kembalikan data setelah pengujian.
- **Loading.** Aktifkan pembatasan kecepatan jaringan di DevTools, lalu muat ulang.

| Skenario uji | Hasil aktual |
| --- | --- |
| Blokir URL contacts.json lalu buka blokir dan klik Coba lagi|Muncul Gagal memuat kontak. saat diblokir; setelah blokir dibuka dan klik Coba lagi, daftar kontak tampil kembali|
| Validasi form kosong/email invalid, tambah & edit kontak, hapus semua, serta ubah tema | Pesan validasi muncul pada input tidak valid, edit mempertahankan ID tetap stabil, hapus semua menampilkan Belum ada kontak., dan pengalih tema mengubah Header serta ContactList |

[Bukti tampilan1](materi-14/bukti/Tampilan1.png)
[Bukti tampilan2](materi-14/bukti/Tampilan2.png)
[Bukti tampilan3](materi-14/bukti/Tampilan3.png)

