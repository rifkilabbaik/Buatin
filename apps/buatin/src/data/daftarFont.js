export const DAFTAR_FONT = [
  {
    id: 'Fredoka',
    label: 'Fredoka',
    keluarga: "'Fredoka', sans-serif",
    kategori: 'Judul ramah',
  },
  {
    id: 'Nunito',
    label: 'Nunito',
    keluarga: "'Nunito', sans-serif",
    kategori: 'Isi bulat',
  },
  {
    id: 'Plus Jakarta Sans',
    label: 'Plus Jakarta Sans',
    keluarga: "'Plus Jakarta Sans', sans-serif",
    kategori: 'Modern rapi',
  },
  {
    id: 'Inter',
    label: 'Inter',
    keluarga: "'Inter', sans-serif",
    kategori: 'Antarmuka bersih',
  },
  {
    id: 'Poppins',
    label: 'Poppins',
    keluarga: "'Poppins', sans-serif",
    kategori: 'Geometris tegas',
  },
  {
    id: 'DM Sans',
    label: 'DM Sans',
    keluarga: "'DM Sans', sans-serif",
    kategori: 'Ringkas jelas',
  },
  {
    id: 'Space Grotesk',
    label: 'Space Grotesk',
    keluarga: "'Space Grotesk', sans-serif",
    kategori: 'Teknis editorial',
  },
  {
    id: 'JetBrains Mono',
    label: 'JetBrains Mono',
    keluarga: "'JetBrains Mono', monospace",
    kategori: 'Monospace data',
  },
];

export const PASANGAN_FONT = [
  {
    id: 'bawaan',
    nama: 'Fredoka + Nunito',
    fontJudul: 'Fredoka',
    fontIsi: 'Nunito',
    contoh: 'Ramah dan mudah dibaca',
  },
  {
    id: 'modern',
    nama: 'Plus Jakarta + Inter',
    fontJudul: 'Plus Jakarta Sans',
    fontIsi: 'Inter',
    contoh: 'Bersih untuk aplikasi harian',
  },
  {
    id: 'tegas',
    nama: 'Space Grotesk + DM Sans',
    fontJudul: 'Space Grotesk',
    fontIsi: 'DM Sans',
    contoh: 'Tajam dan berkarakter',
  },
  {
    id: 'produk',
    nama: 'Poppins + Nunito',
    fontJudul: 'Poppins',
    fontIsi: 'Nunito',
    contoh: 'Seimbang untuk produk ritel',
  },
  {
    id: 'keuangan',
    nama: 'Plus Jakarta + JetBrains Mono',
    fontJudul: 'Plus Jakarta Sans',
    fontIsi: 'JetBrains Mono',
    contoh: 'Presisi untuk angka dan tabel',
  },
];

export function cariKeluargaFont(idFont) {
  const temu = DAFTAR_FONT.find((item) => item.id === idFont);
  return temu ? temu.keluarga : "'Nunito', sans-serif";
}
