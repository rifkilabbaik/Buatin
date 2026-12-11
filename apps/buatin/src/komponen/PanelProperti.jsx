import { useEffect, useState } from 'react';
import {
  ArrowDownIcon,
  ArrowUpIcon,
  DocumentDuplicateIcon,
  TrashIcon,
} from '@heroicons/react/24/outline';
import { PemilihWarna, Pilih, Pill, StateKosong, TabSegmen } from '@bersama/ui';
import { WARNA_UTAMA_BAWAAN } from '@bersama/palet.js';
import { DAFTAR_FONT } from '../data/daftarFont.js';
import { DAFTAR_TEMA_GAYA, PRESET_RADIUS } from '../data/daftarGaya.js';
import { DAFTAR_IKON, DAFTAR_SET_IKON, IkonKanvas } from '../data/daftarIkon.jsx';
import { cariDefinisiBlok } from '../data/katalogBlok.js';

export default function PanelProperti({
  proyek,
  elemenTerpilih,
  warnaUtamaAplikasi,
  padaUbahGayaGlobal,
  padaUbahElemen,
  padaUbahDataElemen,
  padaUbahGayaElemen,
  padaDuplikatElemen,
  padaHapusElemen,
  padaGeserUrutan,
}) {
  const [cakupan, setCakupan] = useState(elemenTerpilih ? 'elemen' : 'semua');

  useEffect(() => {
    if (elemenTerpilih) {
      setCakupan('elemen');
    }
  }, [elemenTerpilih?.id]);

  const modeElemen = cakupan === 'elemen' && Boolean(elemenTerpilih);
  const definisi = elemenTerpilih ? cariDefinisiBlok(elemenTerpilih.tipe) : null;
  const bidang = definisi?.bidangEdit || [];

  const gayaAktif = modeElemen
    ? {
        temaGaya: elemenTerpilih.gaya?.temaGaya || proyek.gayaGlobal.temaGaya,
        radius:
          elemenTerpilih.gaya?.radius !== null && elemenTerpilih.gaya?.radius !== undefined
            ? elemenTerpilih.gaya.radius
            : proyek.gayaGlobal.radius,
        fontJudul: elemenTerpilih.gaya?.fontJudul || proyek.gayaGlobal.fontJudul,
        fontIsi: elemenTerpilih.gaya?.fontIsi || proyek.gayaGlobal.fontIsi,
        setIkon: elemenTerpilih.gaya?.setIkon || proyek.gayaGlobal.setIkon,
        warnaUtama: elemenTerpilih.gaya?.warnaUtama || '',
      }
    : proyek.gayaGlobal;

  const terapkanGaya = (perubahan) => {
    if (modeElemen) {
      padaUbahGayaElemen(elemenTerpilih.id, perubahan);
    } else {
      padaUbahGayaGlobal(perubahan);
    }
  };

  const adalahBebas =
    elemenTerpilih &&
    (proyek.modeTataLetak === 'bebas' ||
      (proyek.modeTataLetak === 'gabungan' && elemenTerpilih.modePosisi === 'bebas'));

  const pilihanFont = DAFTAR_FONT.map((f) => ({
    nilai: f.id,
    label: f.label,
    keterangan: f.kategori,
    keluarga: f.keluarga,
  }));

  const pilihanSetIkon = DAFTAR_SET_IKON.map((s) => ({
    nilai: s.id,
    label: s.label,
    keterangan: s.keterangan,
  }));

  const pilihanIkon = DAFTAR_IKON.map((i) => ({
    nilai: i.id,
    label: i.label,
  }));

  return (
    <div className="panel-properti">
      <div className="panel-properti__atas">
        <TabSegmen
          nilai={cakupan}
          padaUbah={setCakupan}
          lebarPenuh
          labelAria="Cakupan pengaturan gaya"
          pilihan={[
            { nilai: 'elemen', label: 'Elemen ini' },
            { nilai: 'semua', label: 'Semua' },
          ]}
        />
      </div>

      <div className="panel-properti__isi">
        {cakupan === 'elemen' && !elemenTerpilih ? (
          <StateKosong
            judul="Belum ada elemen dipilih"
            deskripsi="Klik elemen di kanvas untuk mengubah isi dan gayanya, atau pindah ke tab Semua."
            aksi={
              <button
                type="button"
                className="ui-tombol ui-tombol--halus ui-tombol--ringkas"
                onClick={() => setCakupan('semua')}
              >
                Atur Gaya Semua
              </button>
            }
          />
        ) : (
          <div className="tumpuk-besar">
            {modeElemen ? (
              <>
                <section className="bagian-properti">
                  <div className="bagian-properti__kepala">
                    <div>
                      <h3 className="bagian-properti__judul">{definisi?.nama}</h3>
                      <span className="teks-petunjuk">{definisi?.kategori}</span>
                    </div>
                    <div className="baris-ringkas">
                      {!adalahBebas ? (
                        <>
                          <button
                            type="button"
                            className="ui-tombol ui-tombol--halus ui-tombol--ikon"
                            onClick={() => padaGeserUrutan(elemenTerpilih.id, -1)}
                            aria-label="Naikkan urutan"
                          >
                            <ArrowUpIcon width={16} height={16} />
                          </button>
                          <button
                            type="button"
                            className="ui-tombol ui-tombol--halus ui-tombol--ikon"
                            onClick={() => padaGeserUrutan(elemenTerpilih.id, 1)}
                            aria-label="Turunkan urutan"
                          >
                            <ArrowDownIcon width={16} height={16} />
                          </button>
                        </>
                      ) : null}
                      <button
                        type="button"
                        className="ui-tombol ui-tombol--halus ui-tombol--ikon"
                        onClick={() => padaDuplikatElemen(elemenTerpilih.id)}
                        aria-label="Duplikat elemen"
                      >
                        <DocumentDuplicateIcon width={16} height={16} />
                      </button>
                      <button
                        type="button"
                        className="ui-tombol ui-tombol--bahaya-halus ui-tombol--ikon"
                        onClick={() => padaHapusElemen(elemenTerpilih.id)}
                        aria-label="Hapus elemen"
                      >
                        <TrashIcon width={16} height={16} />
                      </button>
                    </div>
                  </div>

                  {proyek.modeTataLetak === 'gabungan' ? (
                    <div className="tumpuk-kecil">
                      <span className="ui-label">Posisi Elemen</span>
                      <TabSegmen
                        nilai={elemenTerpilih.modePosisi || 'blok'}
                        padaUbah={(val) =>
                          padaUbahElemen(elemenTerpilih.id, { modePosisi: val })
                        }
                        lebarPenuh
                        labelAria="Mode posisi elemen"
                        pilihan={[
                          { nilai: 'blok', label: 'Blok' },
                          { nilai: 'bebas', label: 'Bebas X/Y' },
                        ]}
                      />
                    </div>
                  ) : null}

                  {!adalahBebas && proyek.kolomAuto === 2 ? (
                    <div className="tumpuk-kecil">
                      <span className="ui-label">Lebar Kolom</span>
                      <TabSegmen
                        nilai={String(elemenTerpilih.rentangKolom || 1)}
                        padaUbah={(val) =>
                          padaUbahElemen(elemenTerpilih.id, { rentangKolom: Number(val) })
                        }
                        lebarPenuh
                        labelAria="Lebar kolom elemen"
                        pilihan={[
                          { nilai: '1', label: '1 Kolom' },
                          { nilai: '2', label: 'Penuh' },
                        ]}
                      />
                    </div>
                  ) : null}

                  {adalahBebas ? (
                    <div className="grid-koordinat">
                      <div>
                        <label className="ui-label">X</label>
                        <input
                          type="number"
                          className="ui-isian"
                          value={Math.round(elemenTerpilih.x || 0)}
                          onChange={(e) =>
                            padaUbahElemen(elemenTerpilih.id, {
                              x: Math.max(0, Number(e.target.value) || 0),
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className="ui-label">Y</label>
                        <input
                          type="number"
                          className="ui-isian"
                          value={Math.round(elemenTerpilih.y || 0)}
                          onChange={(e) =>
                            padaUbahElemen(elemenTerpilih.id, {
                              y: Math.max(0, Number(e.target.value) || 0),
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className="ui-label">Lebar</label>
                        <input
                          type="number"
                          className="ui-isian"
                          value={Math.round(elemenTerpilih.lebar || 200)}
                          onChange={(e) =>
                            padaUbahElemen(elemenTerpilih.id, {
                              lebar: Math.max(84, Number(e.target.value) || 84),
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className="ui-label">Tinggi</label>
                        <input
                          type="number"
                          className="ui-isian"
                          value={Math.round(elemenTerpilih.tinggi || 80)}
                          onChange={(e) =>
                            padaUbahElemen(elemenTerpilih.id, {
                              tinggi: Math.max(44, Number(e.target.value) || 44),
                            })
                          }
                        />
                      </div>
                    </div>
                  ) : null}
                </section>

                <section className="bagian-properti">
                  <h3 className="bagian-properti__judul">Konten</h3>

                  {bidang.includes('judul') ? (
                    <div>
                      <label className="ui-label">Judul / Teks Utama</label>
                      <input
                        type="text"
                        className="ui-isian"
                        value={elemenTerpilih.data?.judul || ''}
                        onChange={(e) =>
                          padaUbahDataElemen(elemenTerpilih.id, { judul: e.target.value })
                        }
                      />
                    </div>
                  ) : null}

                  {bidang.includes('subjudul') ? (
                    <div>
                      <label className="ui-label">Subjudul / Keterangan</label>
                      <input
                        type="text"
                        className="ui-isian"
                        value={elemenTerpilih.data?.subjudul || ''}
                        onChange={(e) =>
                          padaUbahDataElemen(elemenTerpilih.id, { subjudul: e.target.value })
                        }
                      />
                    </div>
                  ) : null}

                  {bidang.includes('angka') ? (
                    <div>
                      <label className="ui-label">Angka / Nominal</label>
                      <input
                        type="text"
                        className="ui-isian"
                        value={elemenTerpilih.data?.angka || ''}
                        onChange={(e) =>
                          padaUbahDataElemen(elemenTerpilih.id, { angka: e.target.value })
                        }
                      />
                    </div>
                  ) : null}

                  {bidang.includes('label') ? (
                    <div>
                      <label className="ui-label">Label</label>
                      <input
                        type="text"
                        className="ui-isian"
                        value={elemenTerpilih.data?.label || ''}
                        onChange={(e) =>
                          padaUbahDataElemen(elemenTerpilih.id, { label: e.target.value })
                        }
                      />
                    </div>
                  ) : null}

                  {bidang.includes('status') ? (
                    <div>
                      <label className="ui-label">Status / Pill</label>
                      <input
                        type="text"
                        className="ui-isian"
                        value={elemenTerpilih.data?.status || ''}
                        onChange={(e) =>
                          padaUbahDataElemen(elemenTerpilih.id, { status: e.target.value })
                        }
                      />
                    </div>
                  ) : null}

                  {bidang.includes('teksTombol') ? (
                    <div>
                      <label className="ui-label">Teks Tombol Utama</label>
                      <input
                        type="text"
                        className="ui-isian"
                        value={elemenTerpilih.data?.teksTombol || ''}
                        onChange={(e) =>
                          padaUbahDataElemen(elemenTerpilih.id, { teksTombol: e.target.value })
                        }
                      />
                    </div>
                  ) : null}

                  {bidang.includes('teksTombolKedua') ? (
                    <div>
                      <label className="ui-label">Teks Tombol Kedua</label>
                      <input
                        type="text"
                        className="ui-isian"
                        value={elemenTerpilih.data?.teksTombolKedua || ''}
                        onChange={(e) =>
                          padaUbahDataElemen(elemenTerpilih.id, {
                            teksTombolKedua: e.target.value,
                          })
                        }
                      />
                    </div>
                  ) : null}

                  {bidang.includes('nilaiProgres') ? (
                    <div>
                      <div className="baris-pisah">
                        <label className="ui-label">Nilai Progres</label>
                        <Pill varian="utama">
                          {Math.round(Number(elemenTerpilih.data?.nilaiProgres) || 0)}%
                        </Pill>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        className="ui-geser"
                        value={Number(elemenTerpilih.data?.nilaiProgres) || 0}
                        onChange={(e) =>
                          padaUbahDataElemen(elemenTerpilih.id, {
                            nilaiProgres: Number(e.target.value),
                          })
                        }
                      />
                    </div>
                  ) : null}

                  {bidang.includes('ikon') ? (
                    <Pilih
                      label="Ikon Elemen"
                      nilai={elemenTerpilih.data?.ikon || 'bintang'}
                      pilihan={pilihanIkon}
                      padaUbah={(val) => padaUbahDataElemen(elemenTerpilih.id, { ikon: val })}
                      renderOpsi={(item) => (
                        <span className="baris-ringkas">
                          <IkonKanvas nama={item.nilai} setIkon={gayaAktif.setIkon} ukuran={17} />
                          <span>{item.label}</span>
                        </span>
                      )}
                    />
                  ) : null}

                  {bidang.includes('daftarTeks') ? (
                    <div>
                      <label className="ui-label">Daftar Item (satu per baris)</label>
                      <textarea
                        className="ui-isian"
                        value={(elemenTerpilih.data?.daftarTeks || []).join('\n')}
                        onChange={(e) =>
                          padaUbahDataElemen(elemenTerpilih.id, {
                            daftarTeks: e.target.value
                              .split('\n')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                      />
                    </div>
                  ) : null}
                </section>
              </>
            ) : null}

            <section className="bagian-properti">
              <div className="baris-pisah">
                <h3 className="bagian-properti__judul">Tema Gaya Visual</h3>
                <Pill varian="utama">{modeElemen ? 'Elemen ini' : 'Semua'}</Pill>
              </div>
              <div className="daftar-tema-gaya">
                {DAFTAR_TEMA_GAYA.map((tema) => {
                  const aktif = gayaAktif.temaGaya === tema.id;
                  return (
                    <button
                      key={tema.id}
                      type="button"
                      className={`kartu-pilihan-gaya${aktif ? ' kartu-pilihan-gaya--aktif' : ''}`}
                      onClick={() => terapkanGaya({ temaGaya: tema.id })}
                    >
                      <span className={`contoh-gaya el-gaya--${tema.id}`} aria-hidden="true" />
                      <div className="kartu-pilihan-gaya__teks">
                        <span>{tema.label}</span>
                        <span className="teks-petunjuk">{tema.ringkas}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="bagian-properti">
              <div className="baris-pisah">
                <h3 className="bagian-properti__judul">Pojokan (Radius)</h3>
                <Pill>{gayaAktif.radius}px</Pill>
              </div>
              <div className="grid-preset-radius">
                {PRESET_RADIUS.map((preset) => {
                  const aktif = gayaAktif.radius === preset.nilai;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      className={`tombol-preset${aktif ? ' tombol-preset--aktif' : ''}`}
                      onClick={() => terapkanGaya({ radius: preset.nilai })}
                    >
                      <span>{preset.label}</span>
                      <span className="teks-petunjuk">{preset.nilai}px</span>
                    </button>
                  );
                })}
              </div>
              <div>
                <div className="baris-pisah">
                  <label className="ui-label">Geser halus (0 - 48px)</label>
                  <span className="teks-petunjuk">
                    {Math.min(48, Number(gayaAktif.radius) || 0)}px
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={48}
                  className="ui-geser"
                  value={Math.min(48, Number(gayaAktif.radius) || 0)}
                  onChange={(e) => terapkanGaya({ radius: Number(e.target.value) })}
                />
              </div>
            </section>

            <section className="bagian-properti">
              <h3 className="bagian-properti__judul">Font dan Set Ikon</h3>
              <Pilih
                label="Font Judul"
                nilai={gayaAktif.fontJudul}
                pilihan={pilihanFont}
                padaUbah={(val) => terapkanGaya({ fontJudul: val })}
                renderOpsi={(item) => (
                  <span style={{ fontFamily: item.keluarga }}>{item.label}</span>
                )}
              />
              <Pilih
                label="Font Isi"
                nilai={gayaAktif.fontIsi}
                pilihan={pilihanFont}
                padaUbah={(val) => terapkanGaya({ fontIsi: val })}
                renderOpsi={(item) => (
                  <span style={{ fontFamily: item.keluarga }}>{item.label}</span>
                )}
              />
              <Pilih
                label="Set Ikon"
                nilai={gayaAktif.setIkon}
                pilihan={pilihanSetIkon}
                padaUbah={(val) => terapkanGaya({ setIkon: val })}
              />
            </section>

            <section className="bagian-properti">
              <h3 className="bagian-properti__judul">
                {modeElemen ? 'Warna Elemen' : 'Warna Utama Kanvas'}
              </h3>
              <PemilihWarna
                nilai={gayaAktif.warnaUtama || warnaUtamaAplikasi || WARNA_UTAMA_BAWAAN}
                padaUbah={(hex) => terapkanGaya({ warnaUtama: hex })}
                tombolTambahan={
                  gayaAktif.warnaUtama ? (
                    <button
                      type="button"
                      className="ui-tombol ui-tombol--sekunder ui-tombol--ringkas"
                      onClick={() => terapkanGaya({ warnaUtama: '' })}
                    >
                      Ikut Tema
                    </button>
                  ) : null
                }
              />
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
