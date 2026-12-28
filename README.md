# Praktik Pengembangan Web Modern UNAMA Batch 2

- **Nama:** Dwi Fitria Sari
- **NIM:** [isi NIM]
- **Kelas:** [isi kelas]

Paket terdiri dari 14 tugas yang dapat dijalankan secara terpisah. Materi Tailwind dan React memakai npm. Materi konsol dapat dijalankan dengan Node.js 18 atau lebih baru.

## Materi 01 â€” Profil Mahasiswa

Buka [index.html](materi-01/index.html) di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Muat profil | Satu judul utama dan foto lokal dengan teks alternatif. |
| Klik Kontak | URL berakhir dengan #kontak. |

[Bukti tampilan](materi-01/bukti/tampilan.png)

## Materi 02 â€” Pendaftaran Workshop

Buka [index.html](materi-02/index.html) di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Email salah atau persetujuan kosong | Form tidak valid pada kedua kondisi. |
| Kirim data demo valid | Halaman Terima Kasih terbuka. |
| Putar dan jeda audio dan video | Kedua media dapat diputar dan dijeda. |

[Bukti tampilan](materi-02/bukti/tampilan.png)

## Materi 03 â€” Kartu Profil Mentor

Buka [index.html](materi-03/index.html) di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Periksa bio panjang | Isi bio melebihi tinggi panel dan dapat digulir. |
| Perkecil ke 375 px | Label tetap menempel di dalam kartu. |

[Bukti tampilan](materi-03/bukti/tampilan.png)

## Materi 04 â€” Galeri Proyek Responsif

Buka [index.html](materi-04/index.html) di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Ubah lebar ke 375, 768, 1280 px | Enam kartu membentuk 1, 2, dan 3 kolom tanpa gulir horizontal. |
| Tekan Tab | Tautan detail menerima fokus keyboard. |

[Bukti tampilan](materi-04/bukti/tampilan.png)

## Materi 05 â€” Katalog Kelas

Dari folder `materi-05`, jalankan `npm ci` lalu `npm start`. Biarkan proses berjalan dan buka [src/index.html](materi-05/src/index.html) setelah CSS terbentuk.

| Skenario uji | Hasil aktual |
| --- | --- |
| Ubah lebar ke 375, 768, 1280 px | Enam kartu muncul dalam 1, 2, dan 3 kolom. |
| Klik Lihat Informasi Pendaftaran | Halaman menuju bagian pendaftaran. |

[Bukti tampilan](materi-05/bukti/tampilan.png)

## Materi 06 â€” Form Pendaftaran Terang dan Gelap

Dari folder `materi-06`, jalankan `npm ci` lalu `npm start`. Biarkan proses berjalan dan buka [src/index.html](materi-06/src/index.html) setelah CSS terbentuk.

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Tanpa class `dark` | Mode terang tampil. | Mode terang tampil dengan latar, label, dan input berwarna terang. |
| 2 | Dengan class `dark` | Mode gelap tampil pada label, latar, dan input. | Mode gelap tampil pada label, latar, dan input. |
| 3 | Tekan Tab | Ring fokus terlihat. | Ring fokus terlihat saat berpindah antar kontrol form. |
| 4 | Isi `andi@` | Input email memakai gaya invalid. | Input email menampilkan garis merah dan pesan format email tidak valid. |
| 5 | Pilih kelas penuh | Pilihan tidak bisa diaktifkan. | Opsi Kelas React (penuh) tetap nonaktif dan tidak dapat dipilih. |

[Bukti tampilan](materi-06/bukti/tampilan.png)

## Materi 07 â€” Kasir Kantin

Dari folder `materi-07`, jalankan `node kasir.js`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Anggota dan nonanggota dengan subtotal Rp55.000 | Anggota membayar Rp49.500; nonanggota membayar Rp55.000. |
| Hapus susu dan coba jumlah tidak valid | Total Rp40.000 tanpa diskon. Kosong, abc, 0, âˆ’1, dan 1,5 ditolak. |

[Bukti output](materi-07/bukti/output.txt)

## Materi 08 â€” Penghitung Tiket

Dari folder `materi-08`, jalankan `node tiket.js`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Pesan dua tiket Sesi A lalu coba pesan empat | Sisa A dan B sama-sama 3. Pesanan empat tiket ditolak dan sisa A tetap 3. |
| Panggil fungsi sebelum definisi | Function declaration berhasil dan function expression menghasilkan ReferenceError yang tertangani. |

[Bukti output](materi-08/bukti/output.txt)

## Materi 09 â€” Peminjaman Buku

Dari folder `materi-09`, jalankan `node perpustakaan.js`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Periksa kode buku dan durasi | BK-001 valid, ABC tidak valid. Durasi fisik 7 hari dan digital 3 hari. |
| Kembalikan, pinjam dua kali, kembalikan, lalu pinjam ulang | Pengembalian awal dan peminjaman ganda ditolak. Pinjam ulang berhasil dan referensi method prototype sama. |

[Bukti output](materi-09/bukti/output.txt)

## Materi 10 â€” Pencarian Pengguna

Dari folder `materi-10`, jalankan `node pengguna.js 1`.

- **Fetch berhasil.** Jalankan `node pengguna.js 1`.
- **Gangguan request.** Jalankan `node pengguna.js 1 --offline`.
- **ID tidak ditemukan atau tidak valid.** Jalankan `node pengguna.js 9999` atau `node pengguna.js abc`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Jalankan `node pengguna.js 1` | Nama Nadia Putri dan email nadia@example.com tampil, diikuti pesan pencarian selesai. |
| Coba ID 9999, abc, dan mode `--offline` | Masing-masing tampil sebagai pengguna tidak ditemukan, ID tidak valid, dan gangguan jaringan. |

[Bukti output](materi-10/bukti/output.txt)

## Materi 11 â€” Checklist Workshop

Buka [index.html](materi-11/index.html) di browser.

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Muat halaman | 0 aktif dan pesan kosong. | Menampilkan 0 item aktif dan pesan daftar kosong. |
| 2 | Submit spasi saja | Jumlah tetap 0. | Item tidak ditambahkan; jumlah tetap 0. |
| 3 | Tambah Siapkan laptop dan Cek proyektor | 2 aktif. | Kedua item tampil dan jumlah menjadi 2 item aktif. |
| 4 | Tandai satu selesai lalu aktifkan kembali | Jumlah 1 lalu 2 dan `aria-pressed` berubah. | Jumlah berubah 1 lalu 2; status tombol berubah sesuai keadaan item. |
| 5 | Hapus keduanya | Pesan kosong muncul. | Kedua item terhapus dan pesan daftar kosong tampil kembali. |

[Bukti tampilan](materi-11/bukti/tampilan.png)

## Materi 12 — Panel Sesi Belajar

Dari folder `materi-12`, jalankan `npm ci` lalu `npm run dev`. Buka alamat lokal yang dicetak Vite.

| Skenario uji | Hasil aktual |
| --- | --- |
| Mulai lalu jeda | Timer mencapai 00:01, Mulai nonaktif saat berjalan, dan angka tetap setelah jeda. |
| Reset dan tampilkan ulang | Timer kembali ke 00:00 dalam kondisi berhenti. |

[Bukti tampilan](materi-12/bukti/tampilan.png)

## Materi 13 — Pengelola Tugas

Dari folder `materi-13`, jalankan `npm ci` lalu `npm run dev`. Buka alamat lokal yang dicetak Vite.

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Daftar baru | Pesan belum ada tugas. | Total 0 tugas tersimpan dan pesan kosong tampil. |
| 2 | Tambah satu tugas | Input kembali fokus. | Tugas tampil, input dikosongkan, dan fokus kembali ke input. |
| 3 | Klik Tambah 3 contoh | Jumlah menjadi 4 dan tugas pertama tetap ada. | Tiga contoh ditambahkan; total 4 tugas dan tugas pertama tetap tampil. |
| 4 | Cari DOM dan dom | Hasil sama. | Pencarian tidak membedakan huruf besar dan kecil; hasil kedua kata kunci sama. |
| 5 | Cari teks yang tidak cocok | Pesan hasil tidak ditemukan. | Pesan “Tidak ada tugas yang cocok.” tampil. |
| 6 | Tandai satu tugas | Hanya status baris itu berubah. | Hanya tugas yang dipilih berubah status; tombolnya berganti antara Selesai dan Aktifkan. |

[Bukti tampilan](materi-13/bukti/tampilan.png)

## Materi 14 — Buku Kontak

Dari folder `materi-14`, jalankan `npm ci` lalu `npm run dev`. Buka alamat lokal yang dicetak Vite.

- **Fetch berhasil.** Pastikan `public/contacts.json` berisi array kontak valid, lalu muat ulang halaman.
- **Fetch gagal dan coba lagi.** Di DevTools, blokir permintaan `contacts.json` dari tab Network, lalu muat ulang. Buka blokir, lalu klik **Coba lagi**.
- **Daftar kosong.** Ubah sementara isi fixture menjadi `[]`, lalu muat ulang dan kembalikan data setelah pengujian.
- **Loading.** Aktifkan pembatasan kecepatan jaringan di DevTools, lalu muat ulang.

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Network throttling dan reload | Loading terlihat. | Status “Memuat kontak…” tampil sampai fixture selesai dimuat. |
| 2 | Blokir URL `contacts.json` lalu reload | Pesan error; buka blokir dan klik Coba lagi → daftar tampil. | Pesan gagal muat muncul; setelah akses dibuka dan Coba lagi diklik, daftar kontak tampil kembali. |
| 3 | Ubah fixture menjadi `[]` dan reload | Kondisi kosong muncul. | Judul Daftar Kontak (0) dan pesan “Belum ada kontak.” tampil. |
| 4 | Submit nama kosong atau email `andi@` | Pesan validasi. | Form menampilkan pesan nama wajib atau email tidak valid, dan data tidak disimpan. |
| 5 | Tambah lalu edit kontak | Jumlah tetap saat edit dan ID stabil. | Jumlah kontak tetap dan ID kontak yang diedit tidak berubah. |
| 6 | Hapus kontak terakhir | Daftar kosong. | Jumlah menjadi 0 dan pesan “Belum ada kontak.” tampil. |
| 7 | Ubah tema | Header dan daftar mengikuti. | Header, form, dan daftar berubah mengikuti tema terang atau gelap. |

[Bukti tampilan](materi-14/bukti/tampilan.png)

