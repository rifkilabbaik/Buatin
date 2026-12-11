import { WARNA_UTAMA_BAWAAN } from '@bersama/palet.js';
import { buatProyekBawaan } from '../data/proyekBawaan.js';

const KUNCI_PROYEK = 'buatin.proyek.v1';
const KUNCI_PENGATURAN = 'buatin.pengaturan.v1';

export const PENGATURAN_BAWAAN = {
  tema: 'terang',
  warnaUtama: WARNA_UTAMA_BAWAAN,
  ukuranTeks: 'sedang',
};

export function muatPengaturan() {
  try {
    const mentah = window.localStorage.getItem(KUNCI_PENGATURAN);
    if (!mentah) return { ...PENGATURAN_BAWAAN };
    const hasil = JSON.parse(mentah);
    return {
      tema: ['terang', 'gelap', 'otomatis'].includes(hasil.tema) ? hasil.tema : 'terang',
      warnaUtama: typeof hasil.warnaUtama === 'string' ? hasil.warnaUtama : WARNA_UTAMA_BAWAAN,
      ukuranTeks: ['kecil', 'sedang', 'besar'].includes(hasil.ukuranTeks)
        ? hasil.ukuranTeks
        : 'sedang',
    };
  } catch {
    return { ...PENGATURAN_BAWAAN };
  }
}

export function simpanPengaturan(pengaturan) {
  try {
    window.localStorage.setItem(KUNCI_PENGATURAN, JSON.stringify(pengaturan));
  } catch {
    return false;
  }
  return true;
}

export function muatProyek() {
  try {
    const mentah = window.localStorage.getItem(KUNCI_PROYEK);
    if (!mentah) return buatProyekBawaan();
    const hasil = JSON.parse(mentah);
    if (!hasil || !Array.isArray(hasil.daftarLayar) || hasil.daftarLayar.length === 0) {
      return buatProyekBawaan();
    }
    const layarAda = hasil.daftarLayar.some((l) => l.id === hasil.layarAktifId);
    return {
      ...buatProyekBawaan(),
      ...hasil,
      gayaGlobal: {
        ...buatProyekBawaan().gayaGlobal,
        ...(hasil.gayaGlobal || {}),
      },
      layarAktifId: layarAda ? hasil.layarAktifId : hasil.daftarLayar[0].id,
    };
  } catch {
    return buatProyekBawaan();
  }
}

export function simpanProyek(proyek) {
  try {
    window.localStorage.setItem(KUNCI_PROYEK, JSON.stringify(proyek));
  } catch {
    return false;
  }
  return true;
}
