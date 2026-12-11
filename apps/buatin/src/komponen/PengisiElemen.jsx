import { hitungTokenWarnaUtama, normalisasiHex } from '@bersama/palet.js';
import { cariKeluargaFont } from '../data/daftarFont.js';
import { IkonKanvas } from '../data/daftarIkon.jsx';

function pecahBaris(teks = '', jumlahBagian = 3) {
  const bagian = String(teks)
    .split('|')
    .map((s) => s.trim());
  while (bagian.length < jumlahBagian) bagian.push('');
  return bagian;
}

function inisialDariNama(teks = '') {
  const kata = String(teks).trim().split(/\s+/).filter(Boolean);
  if (kata.length === 0) return 'BU';
  if (kata.length === 1) return kata[0].slice(0, 2).toUpperCase();
  return `${kata[0][0]}${kata[1][0]}`.toUpperCase();
}

export function hitungGayaEfektif(elemen, gayaGlobal, modeGelap = false) {
  const gaya = elemen.gaya || {};
  const temaGaya = gaya.temaGaya || gayaGlobal.temaGaya || 'standar';
  const radius = gaya.radius !== null && gaya.radius !== undefined ? gaya.radius : gayaGlobal.radius ?? 30;
  const fontJudul = gaya.fontJudul || gayaGlobal.fontJudul || 'Fredoka';
  const fontIsi = gaya.fontIsi || gayaGlobal.fontIsi || 'Nunito';
  const setIkon = gaya.setIkon || gayaGlobal.setIkon || 'heroicons';
  const warnaUtama = gaya.warnaUtama || gayaGlobal.warnaUtama || '';

  const gayaInline = {
    '--el-radius': `${radius}px`,
    '--el-radius-dalam': `${Math.min(radius, 18)}px`,
    '--el-font-judul': cariKeluargaFont(fontJudul),
    '--el-font-isi': cariKeluargaFont(fontIsi),
  };

  if (warnaUtama && normalisasiHex(warnaUtama)) {
    Object.assign(gayaInline, hitungTokenWarnaUtama(warnaUtama, modeGelap));
  }

  return {
    temaGaya,
    radius,
    fontJudul,
    fontIsi,
    setIkon,
    warnaUtama,
    gayaInline,
  };
}

export default function PengisiElemen({ elemen, gayaGlobal, modeGelap = false }) {
  const efektif = hitungGayaEfektif(elemen, gayaGlobal, modeGelap);
  const data = elemen.data || {};
  const setIkon = efektif.setIkon;
  const kelasPermukaan = `el-permukaan el-gaya--${efektif.temaGaya}`;

  const renderIkon = (nama, ukuran = 20) => (
    <IkonKanvas nama={nama || data.ikon || 'bintang'} setIkon={setIkon} ukuran={ukuran} />
  );

  let isi;

  switch (elemen.tipe) {
    case 'topbar-standar':
      isi = (
        <div className={`${kelasPermukaan} el-topbar`}>
          <span className="el-tombol-ikon-bulat">{renderIkon('kembali', 18)}</span>
          <span className="el-judul-sedang">{data.judul || 'Judul Layar'}</span>
          <span className="el-tombol-ikon-bulat">{renderIkon(data.ikon || 'pengaturan', 18)}</span>
        </div>
      );
      break;

    case 'topbar-logo':
      isi = (
        <div className={`${kelasPermukaan} el-topbar`}>
          <div className="el-baris-rapat">
            <span className="el-lencana-utama">{renderIkon('kilat', 18)}</span>
            <div>
              <div className="el-judul-sedang">{data.judul || 'Buatin'}</div>
              {data.subjudul ? <div className="el-teks-kecil">{data.subjudul}</div> : null}
            </div>
          </div>
          <div className="el-baris-rapat">
            <span className="el-tombol-ikon-bulat">{renderIkon(data.ikon || 'lonceng', 18)}</span>
            <span className="el-avatar">{data.label || 'RK'}</span>
          </div>
        </div>
      );
      break;

    case 'topbar-cari':
      isi = (
        <div className={`${kelasPermukaan} el-topbar el-topbar--cari`}>
          <div className="el-kotak-cari">
            {renderIkon(data.ikon || 'cari', 18)}
            <span className="el-teks-redup">{data.judul || 'Cari...'}</span>
          </div>
          <span className="el-chip el-chip--aktif">{data.label || 'Filter'}</span>
        </div>
      );
      break;

    case 'topbar-besar':
      isi = (
        <div className={`${kelasPermukaan} el-kartu-isi`}>
          <div className="el-baris-pisah">
            <div>
              <div className="el-judul-besar">{data.judul || 'Ringkasan'}</div>
              <div className="el-teks-kecil">{data.subjudul || '30 Nov 2026'}</div>
            </div>
            <span className="el-pill-utama">
              {renderIkon(data.ikon || 'kalender', 14)}
              <span>{data.status || 'Aktif'}</span>
            </span>
          </div>
        </div>
      );
      break;

    case 'topbar-minimalis':
      isi = (
        <div className={`${kelasPermukaan} el-topbar el-topbar--minimalis`}>
          <div className="el-baris-rapat">
            {renderIkon(data.ikon || 'kembali', 18)}
            <span className="el-judul-sedang">{data.judul || 'Pesanan'}</span>
          </div>
          <span className="el-teks-aksen">{data.label || 'Simpan'}</span>
        </div>
      );
      break;

    case 'menu-pil':
    case 'menu-penuh':
    case 'menu-garis':
    case 'menu-ikon': {
      const daftarLabel = Array.isArray(data.daftarTeks) && data.daftarTeks.length > 0
        ? data.daftarTeks
        : ['Beranda', 'Daftar', 'Dompet', 'Profil'];
      const daftarIkon = Array.isArray(data.daftarIkon)
        ? data.daftarIkon
        : ['beranda', 'daftar', 'dompet', 'pengguna'];
      const varian =
        elemen.tipe === 'menu-pil'
          ? 'el-menu-bawah--pil'
          : elemen.tipe === 'menu-garis'
            ? 'el-menu-bawah--garis'
            : elemen.tipe === 'menu-penuh'
              ? 'el-menu-bawah--penuh'
              : 'el-menu-bawah--ikon';
      isi = (
        <div className={`${kelasPermukaan} el-menu-bawah ${varian}`}>
          {daftarLabel.slice(0, 5).map((teks, idx) => (
            <div
              key={`${teks}-${idx}`}
              className={`el-menu-bawah__item${idx === 0 ? ' el-menu-bawah__item--aktif' : ''}`}
            >
              {renderIkon(idx === 0 ? data.ikon || daftarIkon[0] : daftarIkon[idx] || 'bintang', 20)}
              {elemen.tipe !== 'menu-ikon' ? <span>{teks}</span> : null}
            </div>
          ))}
        </div>
      );
      break;
    }

    case 'menu-tengah': {
      const daftarLabel = Array.isArray(data.daftarTeks) && data.daftarTeks.length >= 4
        ? data.daftarTeks
        : ['Beranda', 'Laporan', 'Catatan', 'Setelan'];
      const daftarIkon = Array.isArray(data.daftarIkon)
        ? data.daftarIkon
        : ['beranda', 'grafik', 'dokumen', 'pengaturan'];
      isi = (
        <div className={`${kelasPermukaan} el-menu-bawah el-menu-bawah--tengah`}>
          <div className="el-menu-bawah__item el-menu-bawah__item--aktif">
            {renderIkon(daftarIkon[0] || 'beranda', 19)}
            <span>{daftarLabel[0]}</span>
          </div>
          <div className="el-menu-bawah__item">
            {renderIkon(daftarIkon[1] || 'grafik', 19)}
            <span>{daftarLabel[1]}</span>
          </div>
          <div className="el-menu-bawah__tengah-tombol">{renderIkon(data.ikon || 'tambah', 22)}</div>
          <div className="el-menu-bawah__item">
            {renderIkon(daftarIkon[2] || 'dokumen', 19)}
            <span>{daftarLabel[2]}</span>
          </div>
          <div className="el-menu-bawah__item">
            {renderIkon(daftarIkon[3] || 'pengaturan', 19)}
            <span>{daftarLabel[3]}</span>
          </div>
        </div>
      );
      break;
    }

    case 'sidebar-standar':
    case 'sidebar-melayang':
    case 'sidebar-gelap': {
      const daftarLabel = Array.isArray(data.daftarTeks) && data.daftarTeks.length > 0
        ? data.daftarTeks
        : ['Beranda', 'Transaksi', 'Produk', 'Laporan'];
      const daftarIkon = Array.isArray(data.daftarIkon)
        ? data.daftarIkon
        : ['beranda', 'dompet', 'keranjang', 'grafik', 'pengaturan'];
      const gelap = elemen.tipe === 'sidebar-gelap';
      isi = (
        <div
          className={`${gelap ? 'el-sidebar el-sidebar--gelap' : `${kelasPermukaan} el-sidebar`}${
            elemen.tipe === 'sidebar-melayang' ? ' el-sidebar--melayang' : ''
          }`}
        >
          <div className="el-sidebar__kepala">
            <span className="el-lencana-utama">{renderIkon(data.ikon || 'beranda', 18)}</span>
            <div>
              <div className="el-judul-sedang">{data.judul || 'Ruang Kerja'}</div>
              {data.subjudul ? <div className="el-teks-kecil">{data.subjudul}</div> : null}
            </div>
          </div>
          <div className="el-sidebar__daftar">
            {daftarLabel.map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className={`el-sidebar__item${idx === 0 ? ' el-sidebar__item--aktif' : ''}`}
              >
                {renderIkon(daftarIkon[idx] || 'daftar', 18)}
                <span>{item}</span>
              </div>
            ))}
          </div>
          {data.label ? <div className="el-sidebar__kaki">{data.label}</div> : null}
        </div>
      );
      break;
    }

    case 'sidebar-ringkas': {
      const daftarIkon = Array.isArray(data.daftarIkon)
        ? data.daftarIkon
        : ['beranda', 'daftar', 'dompet', 'grafik', 'pengaturan'];
      isi = (
        <div className={`${kelasPermukaan} el-sidebar el-sidebar--ringkas`}>
          <span className="el-lencana-utama">{data.judul || 'BK'}</span>
          <div className="el-sidebar__daftar">
            {daftarIkon.map((namaIkon, idx) => (
              <div
                key={`${namaIkon}-${idx}`}
                className={`el-sidebar__ikon-btn${idx === 0 ? ' el-sidebar__ikon-btn--aktif' : ''}`}
              >
                {renderIkon(idx === 0 ? data.ikon || namaIkon : namaIkon, 20)}
              </div>
            ))}
          </div>
        </div>
      );
      break;
    }

    case 'kartu-angka':
      isi = (
        <div className={`${kelasPermukaan} el-kartu-isi`}>
          <div className="el-baris-pisah">
            <span className="el-teks-kecil">{data.label || 'Saldo Tersedia'}</span>
            <span className="el-lencana-lunak">{renderIkon(data.ikon || 'dompet', 18)}</span>
          </div>
          <div className="el-angka-besar">{data.angka || 'Rp 12.500.000'}</div>
          <div className="el-baris-pisah">
            <span className="el-pill-sukses">{data.status || '+14%'}</span>
            <span className="el-teks-kecil">{data.subjudul || '30 Nov 2026'}</span>
          </div>
        </div>
      );
      break;

    case 'kartu-dua-kolom':
      isi = (
        <div className="el-grid-dua">
          <div className={`${kelasPermukaan} el-kartu-isi el-kartu-isi--padat`}>
            <div className="el-baris-pisah">
              <span className="el-teks-kecil">{data.label || 'Pemasukan'}</span>
              {renderIkon(data.ikon || 'grafik', 16)}
            </div>
            <div className="el-angka-sedang">{data.angka || 'Rp 6.450.000'}</div>
          </div>
          <div className={`${kelasPermukaan} el-kartu-isi el-kartu-isi--padat`}>
            <div className="el-baris-pisah">
              <span className="el-teks-kecil">{data.judul || 'Pengeluaran'}</span>
              {renderIkon('dompet', 16)}
            </div>
            <div className="el-angka-sedang">{data.subjudul || 'Rp 2.180.000'}</div>
          </div>
        </div>
      );
      break;

    case 'kartu-progres': {
      const persen = Math.min(100, Math.max(0, Number(data.nilaiProgres) || 72));
      isi = (
        <div className={`${kelasPermukaan} el-kartu-isi`}>
          <div className="el-baris-pisah">
            <div className="el-baris-rapat">
              <span className="el-lencana-lunak">{renderIkon(data.ikon || 'bintang', 18)}</span>
              <div>
                <div className="el-judul-sedang">{data.judul || 'Target'}</div>
                <div className="el-teks-kecil">{data.subjudul || '30 Nov 2026'}</div>
              </div>
            </div>
            <span className="el-pill-utama">{data.status || `${persen}%`}</span>
          </div>
          <div className="el-angka-sedang">{data.angka || 'Rp 15.000.000'}</div>
          <div className="el-progres-rel">
            <div className="el-progres-isi" style={{ width: `${persen}%` }} />
          </div>
        </div>
      );
      break;
    }

    case 'kartu-grafik': {
      const baris = Array.isArray(data.daftarTeks) && data.daftarTeks.length > 0
        ? data.daftarTeks
        : ['Sen:45', 'Sel:70', 'Rab:58', 'Kam:90', 'Jum:76', 'Sab:96', 'Min:62'];
      isi = (
        <div className={`${kelasPermukaan} el-kartu-isi`}>
          <div className="el-baris-pisah">
            <div>
              <div className="el-teks-kecil">{data.judul || 'Penjualan Mingguan'}</div>
              <div className="el-angka-sedang">{data.angka || 'Rp 4.850.000'}</div>
            </div>
            <span className="el-pill-netral">{data.status || '7 hari'}</span>
          </div>
          <div className="el-grafik-batang">
            {baris.slice(0, 8).map((item, idx) => {
              const [hari, nilaiTeks] = String(item).split(':');
              const tinggi = Math.min(100, Math.max(12, Number(nilaiTeks) || 50));
              return (
                <div key={`${hari}-${idx}`} className="el-grafik-batang__kolom">
                  <div className="el-grafik-batang__rel">
                    <div
                      className={`el-grafik-batang__isi${
                        idx === baris.length - 2 ? ' el-grafik-batang__isi--sorot' : ''
                      }`}
                      style={{ height: `${tinggi}%` }}
                    />
                  </div>
                  <span className="el-teks-mikro">{(hari || '').trim()}</span>
                </div>
              );
            })}
          </div>
        </div>
      );
      break;
    }

    case 'kartu-aksi': {
      const daftarAksi = Array.isArray(data.daftarTeks) && data.daftarTeks.length > 0
        ? data.daftarTeks
        : ['Kirim', 'Terima', 'Tagihan', 'Riwayat'];
      const daftarIkon = Array.isArray(data.daftarIkon)
        ? data.daftarIkon
        : ['bagikan', 'unduh', 'dokumen', 'kalender'];
      isi = (
        <div className={`${kelasPermukaan} el-kartu-isi`}>
          <div className="el-judul-sedang">{data.judul || 'Aksi Cepat'}</div>
          <div className="el-grid-aksi">
            {daftarAksi.slice(0, 4).map((aksi, idx) => (
              <div key={`${aksi}-${idx}`} className="el-aksi-item">
                <span className="el-lencana-lunak">
                  {renderIkon(idx === 0 ? data.ikon || daftarIkon[0] : daftarIkon[idx] || 'kilat', 18)}
                </span>
                <span className="el-teks-mikro">{aksi}</span>
              </div>
            ))}
          </div>
        </div>
      );
      break;
    }

    case 'tombol-pil':
      isi = (
        <div className="el-tombol-penuh el-tombol-penuh--utama">
          {renderIkon(data.ikon || 'ceklis', 18)}
          <span>{data.teksTombol || 'Simpan Perubahan'}</span>
        </div>
      );
      break;

    case 'tombol-garis':
      isi = (
        <div className="el-tombol-penuh el-tombol-penuh--garis">
          {renderIkon(data.ikon || 'unduh', 18)}
          <span>{data.teksTombol || 'Unduh Ringkasan'}</span>
        </div>
      );
      break;

    case 'tombol-grup':
      isi = (
        <div className="el-grid-dua">
          <div className="el-tombol-penuh el-tombol-penuh--garis">
            <span>{data.teksTombolKedua || 'Simpan Draf'}</span>
          </div>
          <div className="el-tombol-penuh el-tombol-penuh--utama">
            {renderIkon(data.ikon || 'dompet', 17)}
            <span>{data.teksTombol || 'Bayar'}</span>
          </div>
        </div>
      );
      break;

    case 'tombol-tambah':
      isi = (
        <div className="el-fab-contoh">
          {renderIkon(data.ikon || 'tambah', 20)}
          <span>{data.teksTombol || 'Catat Baru'}</span>
        </div>
      );
      break;

    case 'tombol-chip': {
      const daftarChip = Array.isArray(data.daftarTeks) && data.daftarTeks.length > 0
        ? data.daftarTeks
        : ['Semua', 'Selesai', 'Diproses', 'Terjadwal'];
      isi = (
        <div className="el-baris-chip">
          {daftarChip.map((chip, idx) => (
            <span key={`${chip}-${idx}`} className={`el-chip${idx === 0 ? ' el-chip--aktif' : ''}`}>
              {chip}
            </span>
          ))}
        </div>
      );
      break;
    }

    case 'form-isian':
      isi = (
        <div className={`${kelasPermukaan} el-kartu-isi el-kartu-isi--padat`}>
          <div className="el-teks-kecil">{data.label || 'Nama Penerima'}</div>
          <div className="el-isian-tiruan">
            {renderIkon(data.ikon || 'pengguna', 17)}
            <span>{data.judul || 'Siti Rahmawati'}</span>
          </div>
          {data.subjudul ? <div className="el-teks-mikro">{data.subjudul}</div> : null}
        </div>
      );
      break;

    case 'form-pilih': {
      const opsi = Array.isArray(data.daftarTeks) ? data.daftarTeks : ['Pilihan 1', 'Pilihan 2'];
      isi = (
        <div className={`${kelasPermukaan} el-kartu-isi el-kartu-isi--padat`}>
          <div className="el-teks-kecil">{data.label || 'Kategori'}</div>
          <div className="el-isian-tiruan el-baris-pisah">
            <span>{data.judul || opsi[0]}</span>
            <span className="el-teks-redup">v</span>
          </div>
          <div className="el-baris-chip">
            {opsi.slice(0, 3).map((item, idx) => (
              <span key={`${item}-${idx}`} className={`el-chip${idx === 0 ? ' el-chip--aktif' : ''}`}>
                {item}
              </span>
            ))}
          </div>
        </div>
      );
      break;
    }

    case 'form-cari':
      isi = (
        <div className={`${kelasPermukaan} el-topbar el-topbar--cari`}>
          <div className="el-kotak-cari">
            {renderIkon('cari', 18)}
            <span className="el-teks-redup">{data.judul || 'Cari transaksi...'}</span>
          </div>
          <span className="el-tombol-ikon-bulat">{renderIkon(data.ikon || 'filter', 18)}</span>
        </div>
      );
      break;

    case 'form-saklar':
      isi = (
        <div className={`${kelasPermukaan} el-kartu-isi el-kartu-isi--padat`}>
          <div className="el-baris-pisah">
            <div className="el-baris-rapat">
              <span className="el-lencana-lunak">{renderIkon(data.ikon || 'lonceng', 18)}</span>
              <div>
                <div className="el-judul-sedang">{data.judul || 'Pengingat'}</div>
                <div className="el-teks-kecil">{data.subjudul || 'Aktif setiap hari'}</div>
              </div>
            </div>
            <div className="el-saklar-tiruan">
              <span className="el-saklar-tiruan__bola" />
            </div>
          </div>
        </div>
      );
      break;

    case 'form-konfirmasi':
      isi = (
        <div className={`${kelasPermukaan} el-kartu-isi`}>
          <div className="el-baris-rapat">
            <span className="el-lencana-lunak">{renderIkon(data.ikon || 'info', 20)}</span>
            <div className="el-judul-sedang">{data.judul || 'Konfirmasi tindakan'}</div>
          </div>
          <div className="el-teks-kecil">{data.subjudul || 'Periksa kembali sebelum melanjutkan.'}</div>
          <div className="el-grid-dua">
            <div className="el-tombol-penuh el-tombol-penuh--garis">
              <span>{data.teksTombolKedua || 'Batal'}</span>
            </div>
            <div className="el-tombol-penuh el-tombol-penuh--utama">
              <span>{data.teksTombol || 'Lanjut'}</span>
            </div>
          </div>
        </div>
      );
      break;

    case 'daftar-avatar': {
      const baris = Array.isArray(data.daftarTeks) ? data.daftarTeks : [];
      isi = (
        <div className={`${kelasPermukaan} el-kartu-isi`}>
          <div className="el-judul-sedang">{data.judul || 'Daftar Anggota'}</div>
          <div className="el-daftar-vertikal">
            {baris.map((teks, idx) => {
              const [nama, peran, status] = pecahBaris(teks, 3);
              return (
                <div key={`${teks}-${idx}`} className="el-baris-daftar">
                  <div className="el-baris-rapat">
                    <span className="el-avatar">{inisialDariNama(nama)}</span>
                    <div>
                      <div className="el-teks-tebal">{nama}</div>
                      <div className="el-teks-mikro">{peran}</div>
                    </div>
                  </div>
                  {status ? <span className="el-pill-netral">{status}</span> : null}
                </div>
              );
            })}
          </div>
        </div>
      );
      break;
    }

    case 'daftar-transaksi': {
      const baris = Array.isArray(data.daftarTeks) ? data.daftarTeks : [];
      isi = (
        <div className={`${kelasPermukaan} el-kartu-isi`}>
          <div className="el-baris-pisah">
            <div className="el-judul-sedang">{data.judul || 'Transaksi Terbaru'}</div>
            <span className="el-teks-aksen">{data.label || 'Lihat semua'}</span>
          </div>
          <div className="el-daftar-vertikal">
            {baris.map((teks, idx) => {
              const [nama, tanggal, nominal] = pecahBaris(teks, 3);
              const masuk = nominal.startsWith('+');
              return (
                <div key={`${teks}-${idx}`} className="el-baris-daftar">
                  <div className="el-baris-rapat">
                    <span className="el-lencana-lunak">{renderIkon(data.ikon || 'dompet', 16)}</span>
                    <div>
                      <div className="el-teks-tebal">{nama}</div>
                      <div className="el-teks-mikro">{tanggal}</div>
                    </div>
                  </div>
                  <span className={masuk ? 'el-nominal-masuk' : 'el-nominal-keluar'}>{nominal}</span>
                </div>
              );
            })}
          </div>
        </div>
      );
      break;
    }

    case 'tabel-ringkas': {
      const baris = Array.isArray(data.daftarTeks) ? data.daftarTeks : [];
      isi = (
        <div className={`${kelasPermukaan} el-kartu-isi`}>
          <div className="el-judul-sedang">{data.judul || 'Ringkasan Pesanan'}</div>
          <div className="el-tabel">
            <div className="el-tabel__kepala">
              <span>Kode</span>
              <span>Tanggal</span>
              <span>Nominal</span>
              <span>Status</span>
            </div>
            {baris.map((teks, idx) => {
              const [kode, tanggal, nominal, status] = pecahBaris(teks, 4);
              return (
                <div key={`${teks}-${idx}`} className="el-tabel__baris">
                  <span className="el-teks-tebal">{kode}</span>
                  <span className="el-teks-mikro">{tanggal}</span>
                  <span>{nominal}</span>
                  <span className="el-pill-utama">{status}</span>
                </div>
              );
            })}
          </div>
        </div>
      );
      break;
    }

    case 'daftar-pengaturan': {
      const baris = Array.isArray(data.daftarTeks) ? data.daftarTeks : [];
      isi = (
        <div className={`${kelasPermukaan} el-kartu-isi`}>
          <div className="el-judul-sedang">{data.judul || 'Pengaturan'}</div>
          <div className="el-daftar-vertikal">
            {baris.map((teks, idx) => {
              const [nama, nilai] = pecahBaris(teks, 2);
              return (
                <div key={`${teks}-${idx}`} className="el-baris-daftar">
                  <div className="el-baris-rapat">
                    {renderIkon(data.ikon || 'pengaturan', 17)}
                    <span className="el-teks-tebal">{nama}</span>
                  </div>
                  <span className="el-teks-kecil">{nilai} &gt;</span>
                </div>
              );
            })}
          </div>
        </div>
      );
      break;
    }

    case 'daftar-kosong':
      isi = (
        <div className={`${kelasPermukaan} el-kosong`}>
          <span className="el-lencana-lunak el-lencana-lunak--besar">
            {renderIkon(data.ikon || 'dokumen', 24)}
          </span>
          <div className="el-judul-sedang">{data.judul || 'Belum ada data'}</div>
          <div className="el-teks-kecil">{data.subjudul || 'Tambahkan item baru untuk memulai.'}</div>
          <span className="el-chip el-chip--aktif">{data.teksTombol || 'Tambah Item'}</span>
        </div>
      );
      break;

    case 'populer-tab': {
      const tab = Array.isArray(data.daftarTeks) && data.daftarTeks.length > 0
        ? data.daftarTeks
        : ['Harian', 'Mingguan', 'Bulanan'];
      isi = (
        <div className={`${kelasPermukaan} el-tab-tiruan`}>
          {tab.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className={`el-tab-tiruan__item${idx === 0 ? ' el-tab-tiruan__item--aktif' : ''}`}
            >
              {item}
            </span>
          ))}
        </div>
      );
      break;
    }

    case 'populer-progres': {
      const persen = Math.min(100, Math.max(0, Number(data.nilaiProgres) || 80));
      isi = (
        <div className={`${kelasPermukaan} el-kartu-isi el-kartu-isi--padat`}>
          <div className="el-baris-pisah">
            <span className="el-teks-tebal">{data.label || 'Progres'}</span>
            <span className="el-teks-aksen">{persen}%</span>
          </div>
          <div className="el-progres-rel">
            <div className="el-progres-isi" style={{ width: `${persen}%` }} />
          </div>
          {data.subjudul ? <div className="el-teks-mikro">{data.subjudul}</div> : null}
        </div>
      );
      break;
    }

    case 'populer-banner':
      isi = (
        <div className={`${kelasPermukaan} el-banner`}>
          <span className="el-lencana-utama">{renderIkon(data.ikon || 'info', 19)}</span>
          <div className="el-banner__teks">
            <div className="el-teks-tebal">{data.judul || 'Informasi'}</div>
            <div className="el-teks-mikro">{data.subjudul || 'Pesan singkat untuk pengguna.'}</div>
          </div>
          {data.teksTombol ? <span className="el-chip el-chip--aktif">{data.teksTombol}</span> : null}
        </div>
      );
      break;

    case 'populer-profil':
      isi = (
        <div className={`${kelasPermukaan} el-kartu-isi`}>
          <div className="el-baris-pisah">
            <div className="el-baris-rapat">
              <span className="el-avatar el-avatar--besar">{data.label || 'AL'}</span>
              <div>
                <div className="el-judul-sedang">{data.judul || 'Ayu Lestari'}</div>
                <div className="el-teks-kecil">{data.subjudul || 'Bandung'}</div>
              </div>
            </div>
            <span className="el-pill-sukses">
              {renderIkon(data.ikon || 'ceklis', 14)}
              <span>{data.status || 'Aktif'}</span>
            </span>
          </div>
        </div>
      );
      break;

    case 'populer-pemisah':
      isi = (
        <div className="el-pemisah">
          <span className="el-pemisah__garis" />
          {data.label ? <span className="el-teks-mikro">{data.label}</span> : null}
          <span className="el-pemisah__garis" />
        </div>
      );
      break;

    case 'populer-gambar':
      isi = (
        <div className={`${kelasPermukaan} el-placeholder-gambar`}>
          <span className="el-lencana-lunak el-lencana-lunak--besar">
            {renderIkon(data.ikon || 'gambar', 26)}
          </span>
          <div className="el-judul-sedang">{data.judul || 'Pratinjau Gambar'}</div>
          <div className="el-teks-mikro">{data.subjudul || 'Rasio 16:9'}</div>
        </div>
      );
      break;

    case 'blok-ikon':
    default:
      isi = (
        <div className={`${kelasPermukaan} el-kartu-ikon`}>
          <span className="el-lencana-utama">{renderIkon(data.ikon || 'bintang', 24)}</span>
          <div className="el-teks-tebal">{data.judul || 'Ikon'}</div>
          {data.subjudul ? <div className="el-teks-mikro">{data.subjudul}</div> : null}
        </div>
      );
      break;
  }

  return (
    <div className="el-bungkus" style={efektif.gayaInline}>
      {isi}
    </div>
  );
}
