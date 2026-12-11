import { renderToStaticMarkup } from 'react-dom/server';
import temaMentah from '@bersama/tema.css?raw';
import { hitungTokenWarnaUtama } from '@bersama/palet.js';
import { formatTanggal } from '@bersama/format.js';
import gayaAplikasiMentah from '../gayaAplikasi.css?raw';
import { UKURAN_PERANGKAT } from '../data/daftarGaya.js';
import PengisiElemen from '../komponen/PengisiElemen.jsx';
import { namaBerkasAman, unduhBlob } from './proyekJson.js';

function lolosHtml(teks) {
  return String(teks ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderSatuLayar(layar, proyek, modeGelap) {
  const ukuran = UKURAN_PERANGKAT[proyek.targetPerangkat] || UKURAN_PERANGKAT.hp;
  const elemenBlok = proyek.modeTataLetak === 'bebas'
    ? []
    : layar.elemen.filter((el) => proyek.modeTataLetak === 'auto' || el.modePosisi !== 'bebas');
  const elemenBebas = proyek.modeTataLetak === 'auto'
    ? []
    : layar.elemen.filter((el) => proyek.modeTataLetak === 'bebas' || el.modePosisi === 'bebas');

  const markup = renderToStaticMarkup(
    <div
      className={`kanvas-papan kanvas-papan--${proyek.targetPerangkat} kanvas-gaya-latar--${proyek.gayaGlobal.temaGaya}`}
      style={{ width: `${ukuran.lebar}px`, minHeight: `${ukuran.tinggi}px`, position: 'relative' }}
    >
      {elemenBlok.length > 0 ? (
        <div
          className={`kanvas-aliran${proyek.kolomAuto === 2 ? ' kanvas-aliran--dua' : ''}`}
        >
          {elemenBlok.map((el) => (
            <div
              key={el.id}
              className={
                proyek.kolomAuto === 2 && el.rentangKolom === 2 ? 'kanvas-item--penuh' : ''
              }
            >
              <PengisiElemen elemen={el} gayaGlobal={proyek.gayaGlobal} modeGelap={modeGelap} />
            </div>
          ))}
        </div>
      ) : null}

      {elemenBebas.map((el) => (
        <div
          key={el.id}
          style={{
            position: 'absolute',
            left: `${el.x}px`,
            top: `${el.y}px`,
            width: `${el.lebar}px`,
            minHeight: `${el.tinggi}px`,
          }}
        >
          <PengisiElemen elemen={el} gayaGlobal={proyek.gayaGlobal} modeGelap={modeGelap} />
        </div>
      ))}
    </div>,
  );

  return markup;
}

export function eksporMockupHtml(proyek, pengaturan, modeGelap = false) {
  const tokenUtama = hitungTokenWarnaUtama(pengaturan.warnaUtama, modeGelap);
  const barisVariabel = Object.entries(tokenUtama)
    .map(([kunci, nilai]) => `${kunci}: ${nilai};`)
    .join('\n');

  const tanggalEkspor = formatTanggal(new Date());
  const ukuran = UKURAN_PERANGKAT[proyek.targetPerangkat] || UKURAN_PERANGKAT.hp;

  const tombolNavigasi = proyek.daftarLayar
    .map(
      (layar, idx) =>
        `<button type="button" class="ekspor-tab${idx === 0 ? ' aktif' : ''}" data-target="${lolosHtml(
          layar.id,
        )}">${lolosHtml(layar.nama)}</button>`,
    )
    .join('');

  const bagianLayar = proyek.daftarLayar
    .map(
      (layar, idx) => `
      <section class="ekspor-layar${idx === 0 ? ' tampil' : ''}" data-layar="${lolosHtml(layar.id)}">
        <div class="ekspor-layar-judul">${lolosHtml(layar.nama)} (${ukuran.keterangan})</div>
        <div class="ekspor-layar-gulir">
          ${renderSatuLayar(layar, proyek, modeGelap)}
        </div>
      </section>`,
    )
    .join('\n');

  const dokumen = `<!doctype html>
<html lang="id" data-tema="${modeGelap ? 'gelap' : 'terang'}" data-ukuran="${lolosHtml(
    pengaturan.ukuranTeks || 'sedang',
  )}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${lolosHtml(proyek.nama)} - Mockup Buatin</title>
  <style>
${temaMentah}
${gayaAplikasiMentah}
:root {
${barisVariabel}
}
body {
  padding: 1.5rem 1rem 3rem;
  background-color: var(--latar-kanvas);
  background-image: radial-gradient(var(--titik-kanvas) 1.2px, transparent 1.2px);
  background-size: 20px 20px;
}
.ekspor-kepala {
  max-width: 1320px;
  margin: 0 auto 1.25rem;
  padding: 1rem 1.25rem;
  border-radius: var(--radius-kartu);
  background: var(--permukaan);
  border: 1px solid var(--garis);
  box-shadow: var(--bayangan-lembut);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}
.ekspor-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}
.ekspor-tab {
  min-height: 2.35rem;
  padding: 0 1rem;
  border-radius: 999px;
  border: 1.5px solid var(--garis);
  background: var(--permukaan-2);
  color: var(--teks);
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
}
.ekspor-tab.aktif {
  background: var(--primary);
  color: var(--on-primary);
  border-color: var(--primary);
}
.ekspor-wadah {
  max-width: 1320px;
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2rem;
}
.ekspor-layar {
  display: none;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  max-width: 100%;
}
.ekspor-layar.tampil,
.ekspor-wadah.semua .ekspor-layar {
  display: flex;
}
.ekspor-layar-judul {
  font-size: 0.9rem;
  color: var(--teks-sekunder);
}
.ekspor-layar-gulir {
  max-width: 100%;
  overflow-x: auto;
  padding: 0.5rem;
}
  </style>
</head>
<body>
  <header class="ekspor-kepala">
    <div>
      <h1 style="font-size: 1.35rem; margin-bottom: 0.15rem;">${lolosHtml(proyek.nama)}</h1>
      <div style="font-size: 0.8rem; color: var(--teks-sekunder);">
        Dibuat di Buatin - ${proyek.daftarLayar.length} layar - ${lolosHtml(tanggalEkspor)}
      </div>
    </div>
    <nav class="ekspor-nav" aria-label="Daftar layar">
      ${tombolNavigasi}
      <button type="button" class="ekspor-tab" data-target="__semua__">Tampilkan Semua</button>
    </nav>
  </header>
  <main class="ekspor-wadah" id="wadahLayar">
    ${bagianLayar}
  </main>
  <script>
    (function () {
      var tombol = document.querySelectorAll('.ekspor-tab');
      var wadah = document.getElementById('wadahLayar');
      var layar = document.querySelectorAll('.ekspor-layar');
      tombol.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var target = btn.getAttribute('data-target');
          tombol.forEach(function (b) { b.classList.remove('aktif'); });
          btn.classList.add('aktif');
          if (target === '__semua__') {
            wadah.classList.add('semua');
          } else {
            wadah.classList.remove('semua');
            layar.forEach(function (sec) {
              sec.classList.toggle('tampil', sec.getAttribute('data-layar') === target);
            });
          }
        });
      });
    })();
  </script>
</body>
</html>`;

  const blob = new Blob([dokumen], { type: 'text/html;charset=utf-8' });
  unduhBlob(blob, `${namaBerkasAman(proyek.nama)}-mockup.html`);
}
