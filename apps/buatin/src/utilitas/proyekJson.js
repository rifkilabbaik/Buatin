import { buatProyekBawaan } from '../data/proyekBawaan.js';

export function namaBerkasAman(nama = 'buatin') {
  const bersih = String(nama)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return bersih || 'proyek-buatin';
}

export function unduhBlob(blob, namaBerkas) {
  const tautan = document.createElement('a');
  const url = URL.createObjectURL(blob);
  tautan.href = url;
  tautan.download = namaBerkas;
  document.body.appendChild(tautan);
  tautan.click();
  document.body.removeChild(tautan);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function eksporProyekJson(proyek) {
  const isi = JSON.stringify(proyek, null, 2);
  const blob = new Blob([isi], { type: 'application/json;charset=utf-8' });
  unduhBlob(blob, `${namaBerkasAman(proyek.nama)}.json`);
}

export function validasiDanMuatJson(teksJson) {
  let data;
  try {
    data = JSON.parse(teksJson);
  } catch {
    throw new Error('Format berkas JSON tidak valid.');
  }

  if (!data || typeof data !== 'object' || !Array.isArray(data.daftarLayar)) {
    throw new Error('Berkas bukan proyek Buatin yang valid.');
  }

  if (data.daftarLayar.length === 0) {
    throw new Error('Proyek harus memiliki minimal satu layar.');
  }

  const bawaan = buatProyekBawaan();
  const daftarLayar = data.daftarLayar.map((layar, idx) => ({
    id: typeof layar.id === 'string' && layar.id ? layar.id : `layar-${idx + 1}`,
    nama: typeof layar.nama === 'string' && layar.nama.trim() ? layar.nama.trim() : `Layar ${idx + 1}`,
    elemen: Array.isArray(layar.elemen) ? layar.elemen : [],
  }));

  const layarAktifAda = daftarLayar.some((l) => l.id === data.layarAktifId);

  return {
    ...bawaan,
    ...data,
    nama: typeof data.nama === 'string' && data.nama.trim() ? data.nama.trim() : 'Proyek Impor',
    targetPerangkat: data.targetPerangkat === 'desktop' ? 'desktop' : 'hp',
    modeTataLetak: ['auto', 'bebas', 'gabungan'].includes(data.modeTataLetak)
      ? data.modeTataLetak
      : 'auto',
    kolomAuto: data.kolomAuto === 2 ? 2 : 1,
    gayaGlobal: {
      ...bawaan.gayaGlobal,
      ...(data.gayaGlobal || {}),
    },
    layarAktifId: layarAktifAda ? data.layarAktifId : daftarLayar[0].id,
    daftarLayar,
  };
}
