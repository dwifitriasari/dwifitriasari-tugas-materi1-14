const valid = function (jumlah) {
  return Number.isInteger(jumlah) && jumlah > 0;
};

function buatSesi(nama, sisa) {
  return {
    nama,
    pesan(jumlah) {
      if (!valid(jumlah)) {
        return `${this.nama} - Pemesanan ${jumlah} tiket ditolak (harus bilangan bulat positif). Sisa ${sisa}.`;
      }
      if (jumlah > sisa) {
        return `${this.nama} - Pemesanan ${jumlah} tiket ditolak. Sisa ${sisa}.`;
      }
      sisa -= jumlah;
      return `${this.nama} - ${jumlah} tiket dipesan. Sisa ${sisa}.`;
    },
    lihatSisa() { return sisa; },
  };
}

const a = buatSesi('Sesi A', 5);
const b = buatSesi('Sesi B', 3);
console.log(a.pesan(2));
console.log(`Sesi B - Sisa ${b.lihatSisa()}.`);
console.log(`Sesi A - Pemesanan 4 tiket ditolak. Sisa ${a.lihatSisa()}.`);

console.log('\n--- Uji Input Tidak Valid (0 dan 1.5) ---');
console.log(a.pesan(0));
console.log(a.pesan(1.5));

{
  console.log('\n--- Demo Hoisting ---');
  const hasilDeklarasi = deklarasi();
  let hasilEkspresi = false;
  try { ekspresi(); } catch (error) { hasilEkspresi = error instanceof ReferenceError; }
  function deklarasi() { return 'berhasil'; }
  const ekspresi = function () { return 'Ekspresi sudah diinisialisasi'; };
  console.log(`Hoisting - declaration ${hasilDeklarasi}; expression menghasilkan ${hasilEkspresi ? 'ReferenceError' : 'hasil lain'}.`);
}
