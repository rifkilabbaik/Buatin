import { useRef, useState } from 'react';
import {
  ArrowDownTrayIcon,
  ArrowPathIcon,
  ArrowUpTrayIcon,
  CodeBracketIcon,
  PhotoIcon,
} from '@heroicons/react/24/outline';
import { Konfirmasi, Lembar, Memuat, gunakanToast } from '@bersama/ui';
import { eksporKanvasPng } from '../utilitas/eksporPng.js';
import { eksporMockupHtml } from '../utilitas/eksporHtml.jsx';
import { eksporProyekJson, validasiDanMuatJson } from '../utilitas/proyekJson.js';

export default function PanelEkspor({
  terbuka,
  padaTutup,
  proyek,
  layarAktif,
  pengaturan,
  modeGelap,
  refPapanEkspor,
  padaImporProyek,
  padaResetProyek,
}) {
  const toast = gunakanToast();
  const refInputFile = useRef(null);
  const [sedangPng, setSedangPng] = useState(false);
  const [konfirmasiReset, setKonfirmasiReset] = useState(false);

  const tanganiUnduhPng = async () => {
    setSedangPng(true);
    try {
      await eksporKanvasPng(
        refPapanEkspor.current,
        proyek.nama,
        layarAktif?.nama || 'layar',
      );
      toast('Gambar PNG 2x berhasil diunduh.', { varian: 'sukses' });
    } catch {
      toast('Gagal merender PNG. Coba lagi.', { varian: 'bahaya' });
    } finally {
      setSedangPng(false);
    }
  };

  const tanganiUnduhHtml = () => {
    try {
      eksporMockupHtml(proyek, pengaturan, modeGelap);
      toast('Mockup HTML mandiri berhasil diunduh.', { varian: 'sukses' });
    } catch {
      toast('Gagal membuat berkas HTML.', { varian: 'bahaya' });
    }
  };

  const tanganiUnduhJson = () => {
    eksporProyekJson(proyek);
    toast('Data proyek JSON berhasil disimpan.', { varian: 'sukses' });
  };

  const tanganiPilihBerkas = async (e) => {
    const berkas = e.target.files?.[0];
    e.target.value = '';
    if (!berkas) return;

    try {
      const isi = await berkas.text();
      const proyekBaru = validasiDanMuatJson(isi);
      padaImporProyek(proyekBaru);
      toast(`Proyek "${proyekBaru.nama}" berhasil dimuat.`, { varian: 'sukses' });
      padaTutup();
    } catch (galat) {
      toast(galat?.message || 'Berkas JSON gagal dimuat.', { varian: 'bahaya' });
    }
  };

  return (
    <>
      <Lembar terbuka={terbuka} padaTutup={padaTutup} judul="Ekspor dan Impor">
        <div className="tumpuk-sedang">
          <div className="kartu-ekspor">
            <div>
              <h3 className="bagian-properti__judul">Ekspor PNG (2x)</h3>
              <p className="teks-petunjuk">
                Unduh layar aktif "{layarAktif?.nama || 'Beranda'}" sebagai gambar PNG tajam.
              </p>
            </div>
            <button
              type="button"
              disabled={sedangPng}
              className="ui-tombol ui-tombol--utama"
              onClick={tanganiUnduhPng}
            >
              {sedangPng ? (
                <Memuat label="Merender..." />
              ) : (
                <>
                  <PhotoIcon width={20} height={20} aria-hidden="true" />
                  <span>Unduh PNG 2x</span>
                </>
              )}
            </button>
          </div>

          <div className="kartu-ekspor">
            <div>
              <h3 className="bagian-properti__judul">Ekspor HTML Mockup</h3>
              <p className="teks-petunjuk">
                Satu berkas HTML mandiri berisi seluruh {proyek.daftarLayar.length} layar dengan CSS
                inline tanpa dependensi luar.
              </p>
            </div>
            <button
              type="button"
              className="ui-tombol ui-tombol--sekunder"
              onClick={tanganiUnduhHtml}
            >
              <CodeBracketIcon width={20} height={20} aria-hidden="true" />
              <span>Unduh HTML</span>
            </button>
          </div>

          <div className="kartu-ekspor">
            <div>
              <h3 className="bagian-properti__judul">Simpan atau Muat JSON</h3>
              <p className="teks-petunjuk">
                Simpan cadangan seluruh proyek atau muat kembali dari berkas JSON.
              </p>
            </div>
            <div className="baris-aksi-ekspor">
              <button
                type="button"
                className="ui-tombol ui-tombol--sekunder ui-tombol--ringkas"
                onClick={tanganiUnduhJson}
              >
                <ArrowDownTrayIcon width={18} height={18} aria-hidden="true" />
                <span>Ekspor JSON</span>
              </button>
              <button
                type="button"
                className="ui-tombol ui-tombol--halus ui-tombol--ringkas"
                onClick={() => refInputFile.current?.click()}
              >
                <ArrowUpTrayIcon width={18} height={18} aria-hidden="true" />
                <span>Impor JSON</span>
              </button>
              <input
                ref={refInputFile}
                type="file"
                accept="application/json,.json"
                style={{ display: 'none' }}
                onChange={tanganiPilihBerkas}
              />
            </div>
          </div>

          <div className="kartu-ekspor">
            <div>
              <h3 className="bagian-properti__judul">Reset Proyek</h3>
              <p className="teks-petunjuk">
                Kembalikan semua layar ke contoh bawaan awal Buatin.
              </p>
            </div>
            <button
              type="button"
              className="ui-tombol ui-tombol--bahaya-halus ui-tombol--ringkas"
              onClick={() => setKonfirmasiReset(true)}
            >
              <ArrowPathIcon width={18} height={18} aria-hidden="true" />
              <span>Reset Proyek</span>
            </button>
          </div>
        </div>
      </Lembar>

      <Konfirmasi
        terbuka={konfirmasiReset}
        padaTutup={() => setKonfirmasiReset(false)}
        padaKonfirmasi={() => {
          padaResetProyek();
          padaTutup();
        }}
        judul="Reset Proyek"
        pesan="Seluruh layar dan perubahan saat ini akan diganti dengan proyek bawaan awal."
        labelSetuju="Reset"
        bahaya
      />
    </>
  );
}
