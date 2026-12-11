import { cariDefinisiBlok } from './katalogBlok.js';

export function buatId(awalan = 'id') {
  return `${awalan}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function buatElemenDariTipe(
  tipe,
  targetPerangkat = 'hp',
  posisiY = 16,
  dataTambahan = {},
  opsiTambahan = {},
) {
  const def = cariDefinisiBlok(tipe);
  const lebar = targetPerangkat === 'desktop' ? def.ukuranBawaan.lebarDesktop : def.ukuranBawaan.lebarHp;
  const xBawaan = targetPerangkat === 'desktop' ? 32 : 16;

  return {
    id: buatId('el'),
    tipe: def.tipe,
    modePosisi: opsiTambahan.modePosisi || 'blok',
    rentangKolom: opsiTambahan.rentangKolom || def.rentangBawaan || 1,
    x: opsiTambahan.x ?? xBawaan,
    y: opsiTambahan.y ?? posisiY,
    lebar: opsiTambahan.lebar ?? lebar,
    tinggi: opsiTambahan.tinggi ?? def.ukuranBawaan.tinggi,
    gaya: {
      temaGaya: null,
      radius: null,
      fontJudul: null,
      fontIsi: null,
      setIkon: null,
      warnaUtama: '',
      ...(opsiTambahan.gaya || {}),
    },
    data: {
      ...structuredClone(def.dataBawaan),
      ...dataTambahan,
    },
  };
}

export function buatProyekBawaan() {
  const layarBeranda = {
    id: 'layar-beranda',
    nama: 'Beranda',
    elemen: [
      buatElemenDariTipe('topbar-logo', 'hp', 16),
      buatElemenDariTipe('kartu-angka', 'hp', 100),
      buatElemenDariTipe('kartu-progres', 'hp', 264),
      buatElemenDariTipe('daftar-transaksi', 'hp', 440),
      buatElemenDariTipe('menu-pil', 'hp', 694),
    ],
  };

  const layarDaftar = {
    id: 'layar-daftar',
    nama: 'Daftar',
    elemen: [
      buatElemenDariTipe('topbar-cari', 'hp', 16),
      buatElemenDariTipe('tombol-chip', 'hp', 98),
      buatElemenDariTipe('daftar-avatar', 'hp', 174),
      buatElemenDariTipe('populer-banner', 'hp', 414),
      buatElemenDariTipe('tombol-tambah', 'hp', 538),
    ],
  };

  const layarDetail = {
    id: 'layar-detail',
    nama: 'Detail',
    elemen: [
      buatElemenDariTipe('topbar-standar', 'hp', 16),
      buatElemenDariTipe('populer-profil', 'hp', 96),
      buatElemenDariTipe('kartu-grafik', 'hp', 252),
      buatElemenDariTipe('tombol-grup', 'hp', 464),
    ],
  };

  return {
    versi: 1,
    nama: 'KasHarian',
    targetPerangkat: 'hp',
    modeTataLetak: 'auto',
    kolomAuto: 1,
    gayaGlobal: {
      temaGaya: 'standar',
      radius: 30,
      fontJudul: 'Fredoka',
      fontIsi: 'Nunito',
      setIkon: 'heroicons',
      warnaUtama: '',
    },
    layarAktifId: layarBeranda.id,
    daftarLayar: [layarBeranda, layarDaftar, layarDetail],
  };
}
