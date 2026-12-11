import { useMemo, useState } from 'react';
import { MagnifyingGlassIcon, PlusIcon } from '@heroicons/react/24/outline';
import { Pilih, Pill, StateKosong, TabSegmen } from '@bersama/ui';
import { DAFTAR_FONT, PASANGAN_FONT } from '../data/daftarFont.js';
import { DAFTAR_IKON, DAFTAR_SET_IKON, IkonKanvas } from '../data/daftarIkon.jsx';
import { KATALOG_BLOK } from '../data/katalogBlok.js';

export default function PanelKomponen({
  setIkonAktif,
  adaElemenTerpilih,
  padaTambahBlok,
  padaPilihIkon,
  padaUbahSetIkonGlobal,
  padaTerapkanFont,
}) {
  const [tabAktif, setTabAktif] = useState('standar');
  const [kataCari, setKataCari] = useState('');

  const blokPerKategori = useMemo(() => {
    const kueri = kataCari.trim().toLowerCase();
    const cocok = KATALOG_BLOK.filter((item) => {
      if (item.tab !== tabAktif) return false;
      if (!kueri) return true;
      return (
        item.nama.toLowerCase().includes(kueri) ||
        item.kategori.toLowerCase().includes(kueri)
      );
    });

    const grup = new Map();
    for (const item of cocok) {
      if (!grup.has(item.kategori)) grup.set(item.kategori, []);
      grup.get(item.kategori).push(item);
    }
    return Array.from(grup.entries());
  }, [tabAktif, kataCari]);

  const ikonTerfilter = useMemo(() => {
    const kueri = kataCari.trim().toLowerCase();
    if (!kueri) return DAFTAR_IKON;
    return DAFTAR_IKON.filter(
      (item) =>
        item.label.toLowerCase().includes(kueri) || item.id.toLowerCase().includes(kueri),
    );
  }, [kataCari]);

  const fontTerfilter = useMemo(() => {
    const kueri = kataCari.trim().toLowerCase();
    if (!kueri) return DAFTAR_FONT;
    return DAFTAR_FONT.filter(
      (item) =>
        item.label.toLowerCase().includes(kueri) ||
        item.kategori.toLowerCase().includes(kueri),
    );
  }, [kataCari]);

  const tanganiMulaiSeret = (e, tipe, dataTambahan = null) => {
    e.dataTransfer.setData(
      'application/x-buatin-blok',
      JSON.stringify({ tipe, dataTambahan }),
    );
    e.dataTransfer.effectAllowed = 'copy';
  };

  return (
    <div className="panel-komponen">
      <div className="panel-komponen__atas">
        <TabSegmen
          nilai={tabAktif}
          padaUbah={setTabAktif}
          lebarPenuh
          labelAria="Kategori aset komponen"
          pilihan={[
            { nilai: 'standar', label: 'Standar' },
            { nilai: 'populer', label: 'Populer' },
            { nilai: 'ikon', label: 'Ikon' },
            { nilai: 'font', label: 'Font' },
          ]}
        />

        <div className="kotak-cari-panel">
          <MagnifyingGlassIcon className="kotak-cari-panel__ikon" width={18} height={18} aria-hidden="true" />
          <input
            type="text"
            className="ui-isian kotak-cari-panel__input"
            value={kataCari}
            onChange={(e) => setKataCari(e.target.value)}
            placeholder={
              tabAktif === 'ikon'
                ? 'Cari ikon...'
                : tabAktif === 'font'
                  ? 'Cari font...'
                  : 'Cari blok komponen...'
            }
            aria-label="Cari aset"
          />
        </div>
      </div>

      <div className="panel-komponen__isi">
        {(tabAktif === 'standar' || tabAktif === 'populer') && (
          <div className="tumpuk-sedang">
            {blokPerKategori.length === 0 ? (
              <StateKosong
                judul="Blok tidak ditemukan"
                deskripsi="Coba kata kunci lain atau pindah tab kategori."
              />
            ) : (
              blokPerKategori.map(([kategori, daftar]) => (
                <section key={kategori} className="grup-aset">
                  <div className="grup-aset__kepala">
                    <h3 className="grup-aset__judul">{kategori}</h3>
                    <Pill>{daftar.length}</Pill>
                  </div>
                  <div className="daftar-blok-aset">
                    {daftar.map((item) => (
                      <button
                        key={item.tipe}
                        type="button"
                        draggable
                        className="kartu-aset"
                        onDragStart={(e) => tanganiMulaiSeret(e, item.tipe)}
                        onClick={() => padaTambahBlok(item.tipe)}
                      >
                        <span className="kartu-aset__ikon" aria-hidden="true">
                          <IkonKanvas
                            nama={item.ikonPratinjau}
                            setIkon={setIkonAktif}
                            ukuran={19}
                          />
                        </span>
                        <span className="kartu-aset__nama">{item.nama}</span>
                        <PlusIcon className="kartu-aset__tambah" width={16} height={16} aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </section>
              ))
            )}
          </div>
        )}

        {tabAktif === 'ikon' && (
          <div className="tumpuk-sedang">
            <Pilih
              label="Set Ikon Kanvas"
              nilai={setIkonAktif}
              padaUbah={padaUbahSetIkonGlobal}
              pilihan={DAFTAR_SET_IKON.map((item) => ({
                nilai: item.id,
                label: item.label,
                keterangan: item.keterangan,
              }))}
            />

            <p className="teks-petunjuk">
              {adaElemenTerpilih
                ? 'Klik ikon untuk mengganti ikon elemen terpilih, atau seret ke kanvas.'
                : 'Klik atau seret ikon untuk menambahkan lencana ikon ke kanvas.'}
            </p>

            {ikonTerfilter.length === 0 ? (
              <StateKosong
                judul="Ikon tidak ditemukan"
                deskripsi="Gunakan kata kunci lebih singkat."
              />
            ) : (
              <div className="grid-ikon-aset">
                {ikonTerfilter.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    draggable
                    className="tombol-ikon-aset"
                    onDragStart={(e) =>
                      tanganiMulaiSeret(e, 'blok-ikon', {
                        judul: item.label,
                        subjudul: 'Lencana ikon',
                        ikon: item.id,
                      })
                    }
                    onClick={() => padaPilihIkon(item)}
                  >
                    <IkonKanvas nama={item.id} setIkon={setIkonAktif} ukuran={22} />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {tabAktif === 'font' && (
          <div className="tumpuk-sedang">
            <section className="grup-aset">
              <div className="grup-aset__kepala">
                <h3 className="grup-aset__judul">Pasangan Cepat</h3>
              </div>
              <div className="tumpuk-kecil">
                {PASANGAN_FONT.map((pasangan) => (
                  <button
                    key={pasangan.id}
                    type="button"
                    className="kartu-font-aset"
                    onClick={() =>
                      padaTerapkanFont({
                        fontJudul: pasangan.fontJudul,
                        fontIsi: pasangan.fontIsi,
                      })
                    }
                  >
                    <div
                      className="kartu-font-aset__judul"
                      style={{ fontFamily: `'${pasangan.fontJudul}', sans-serif` }}
                    >
                      {pasangan.nama}
                    </div>
                    <div
                      className="kartu-font-aset__contoh"
                      style={{ fontFamily: `'${pasangan.fontIsi}', sans-serif` }}
                    >
                      {pasangan.contoh}
                    </div>
                  </button>
                ))}
              </div>
            </section>

            <section className="grup-aset">
              <div className="grup-aset__kepala">
                <h3 className="grup-aset__judul">8 Font Offline</h3>
                <Pill>{fontTerfilter.length}</Pill>
              </div>
              <div className="tumpuk-kecil">
                {fontTerfilter.map((font) => (
                  <div key={font.id} className="kartu-font-satuan">
                    <div>
                      <div
                        className="kartu-font-aset__judul"
                        style={{ fontFamily: font.keluarga }}
                      >
                        {font.label}
                      </div>
                      <div className="teks-petunjuk">{font.kategori}</div>
                    </div>
                    <div className="baris-ringkas">
                      <button
                        type="button"
                        className="ui-tombol ui-tombol--halus ui-tombol--ringkas"
                        onClick={() => padaTerapkanFont({ fontJudul: font.id })}
                      >
                        Judul
                      </button>
                      <button
                        type="button"
                        className="ui-tombol ui-tombol--halus ui-tombol--ringkas"
                        onClick={() => padaTerapkanFont({ fontIsi: font.id })}
                      >
                        Isi
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
