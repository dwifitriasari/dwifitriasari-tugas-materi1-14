async function mockFetch(id, offline) {
  await new Promise(resolve => setTimeout(resolve, 100));
  if (offline) throw new Error('Gagal terhubung ke server (simulasi mode offline).');
  if (id !== 1) return { ok: false, status: 404 };
  return { ok: true, status: 200, json: async () => ({ nama: 'Andi Pratama', email: 'andi@example.com' }) };
}
module.exports = mockFetch;
