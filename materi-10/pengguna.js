const fetch = require('./mock-fetch');

function demoCallback() {
  console.log('--- Demo Callback ---');
  console.log('1. Mulai proses sinkron');
  console.log('2. Baris setelah setTimeout langsung jalan lebih dulu');
  return new Promise(resolve => setTimeout(() => {
    console.log('3. Callback setTimeout dieksekusi setelah 200ms');
    resolve();
  }, 200));
}

function demoPromise() {
  console.log('\n--- Demo Promise ---');
  return Promise.resolve('Data demo Promise berhasil dimuat.')
    .then(data => console.log('Resolve:', data))
    .finally(() => console.log('Finally: Demo Promise selesai.'));
}

async function cari(input, offline) {
  console.log('\n--- Pencarian Pengguna ---');
  const id = Number(input);
  if (!/^\d+$/.test(input ?? '') || !Number.isSafeInteger(id) || id < 1) {
    console.log(`Input tidak valid: ${JSON.stringify(input)} bukan bilangan bulat positif.`);
    return;
  }
  try {
    console.log(`Memuat pengguna ${id}...`);
    const response = await fetch(id, offline);
    if (response.status === 404) {
      console.log('Pengguna tidak ditemukan.');
      return;
    }
    if (!response.ok) throw new Error('Respons gagal');
    const { nama, email } = await response.json();
    console.log('Nama:', nama);
    console.log('Email:', email);
  } catch (error) {
    console.log('Gangguan request: ' + error.message);
  } finally {
    console.log('Pencarian selesai.');
  }
}

async function main() {
  await demoCallback();
  await demoPromise();
  await cari(process.argv[2], process.argv.includes('--offline'));
}
main();
