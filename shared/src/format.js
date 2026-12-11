const NAMA_BULAN_SINGKAT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

const pemformatAngka = new Intl.NumberFormat('id-ID');

export function formatAngka(nilai) {
  const angka = Number(nilai);
  if (!Number.isFinite(angka)) return '0';
  return pemformatAngka.format(angka);
}

export function formatRupiah(nilai) {
  const angka = Number(nilai);
  if (!Number.isFinite(angka)) return 'Rp 0';
  const negatif = angka < 0;
  const bagian = pemformatAngka.format(Math.abs(Math.round(angka)));
  return negatif ? `-Rp ${bagian}` : `Rp ${bagian}`;
}

export function formatTanggal(masukan) {
  const tanggal = masukan instanceof Date ? masukan : new Date(masukan);
  if (Number.isNaN(tanggal.getTime())) return '30 Nov 2026';
  const hari = tanggal.getDate();
  const bulan = NAMA_BULAN_SINGKAT[tanggal.getMonth()] || 'Nov';
  const tahun = tanggal.getFullYear();
  return `${hari} ${bulan} ${tahun}`;
}

export function formatPersen(nilai) {
  const angka = Number(nilai);
  if (!Number.isFinite(angka)) return '0%';
  return `${Math.round(angka)}%`;
}
