import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDownIcon,
  ArrowUpIcon,
  DocumentDuplicateIcon,
  PlusIcon,
  TrashIcon,
} from '@heroicons/react/24/outline';
import { Pill, StateKosong, TabSegmen } from '@bersama/ui';
import { UKURAN_PERANGKAT } from '../data/daftarGaya.js';
import PengisiElemen from './PengisiElemen.jsx';

const TOLERANSI_SNAP = 7;

function hitungSnap(kandidat, daftarLain, ukuranKanvas) {
  let x = kandidat.x;
  let y = kandidat.y;
  const garisVertikal = [];
  const garisHorizontal = [];

  const targetX = [
    0,
    16,
    ukuranKanvas.lebar / 2,
    ukuranKanvas.lebar - 16,
    ukuranKanvas.lebar,
  ];
  const targetY = [
    0,
    16,
    ukuranKanvas.tinggi / 2,
    ukuranKanvas.tinggi - 16,
    ukuranKanvas.tinggi,
  ];

  for (const lain of daftarLain) {
    targetX.push(lain.x, lain.x + lain.lebar / 2, lain.x + lain.lebar);
    targetY.push(lain.y, lain.y + lain.tinggi / 2, lain.y + lain.tinggi);
  }

  const titikX = [
    { nilai: x, offset: 0 },
    { nilai: x + kandidat.lebar / 2, offset: kandidat.lebar / 2 },
    { nilai: x + kandidat.lebar, offset: kandidat.lebar },
  ];

  let jarakTerdekatX = TOLERANSI_SNAP + 1;
  let snapX = null;
  for (const t of targetX) {
    for (const p of titikX) {
      const selisih = Math.abs(p.nilai - t);
      if (selisih < jarakTerdekatX) {
        jarakTerdekatX = selisih;
        snapX = { nilaiBaru: t - p.offset, garis: t };
      }
    }
  }
  if (snapX) {
    x = Math.round(snapX.nilaiBaru);
    garisVertikal.push(Math.round(snapX.garis));
  }

  const titikY = [
    { nilai: y, offset: 0 },
    { nilai: y + kandidat.tinggi / 2, offset: kandidat.tinggi / 2 },
    { nilai: y + kandidat.tinggi, offset: kandidat.tinggi },
  ];

  let jarakTerdekatY = TOLERANSI_SNAP + 1;
  let snapY = null;
  for (const t of targetY) {
    for (const p of titikY) {
      const selisih = Math.abs(p.nilai - t);
      if (selisih < jarakTerdekatY) {
        jarakTerdekatY = selisih;
        snapY = { nilaiBaru: t - p.offset, garis: t };
      }
    }
  }
  if (snapY) {
    y = Math.round(snapY.nilaiBaru);
    garisHorizontal.push(Math.round(snapY.garis));
  }

  x = Math.max(0, Math.min(ukuranKanvas.lebar - 40, x));
  y = Math.max(0, y);

  return { x, y, garisVertikal, garisHorizontal };
}

export default function AreaKanvas({
  proyek,
  layarAktif,
  elemenTerpilihId,
  modeGelap,
  refPapanEkspor,
  padaPilihElemen,
  padaTambahBlok,
  padaUbahKolomAuto,
  padaUbahElemen,
  padaUrutkanElemen,
  padaDuplikatElemen,
  padaHapusElemen,
  padaGeserUrutan,
  padaBukaKatalog,
}) {
  const refArea = useRef(null);
  const [modeZoom, setModeZoom] = useState('pas');
  const [skalaPas, setSkalaPas] = useState(1);
  const [seretAktif, setSeretAktif] = useState(false);
  const [idUrutSeret, setIdUrutSeret] = useState(null);
  const [targetUrutId, setTargetUrutId] = useState(null);
  const [garisSnap, setGarisSnap] = useState({ v: [], h: [] });

  const ukuran = UKURAN_PERANGKAT[proyek.targetPerangkat] || UKURAN_PERANGKAT.hp;

  useEffect(() => {
    const hitungSkala = () => {
      const kotak = refArea.current;
      if (!kotak) return;
      const lebarTersedia = Math.max(260, kotak.clientWidth - 40);
      const rasio = Math.min(1, lebarTersedia / ukuran.lebar);
      setSkalaPas(Number(rasio.toFixed(3)));
    };

    hitungSkala();
    const pengamat = new ResizeObserver(hitungSkala);
    if (refArea.current) pengamat.observe(refArea.current);
    return () => pengamat.disconnect();
  }, [ukuran.lebar]);

  const skala = modeZoom === 'pas' ? skalaPas : Number(modeZoom);

  const elemenDaftar = layarAktif?.elemen || [];

  const elemenBlok = useMemo(() => {
    if (proyek.modeTataLetak === 'bebas') return [];
    return elemenDaftar.filter(
      (el) => proyek.modeTataLetak === 'auto' || el.modePosisi !== 'bebas',
    );
  }, [elemenDaftar, proyek.modeTataLetak]);

  const elemenBebas = useMemo(() => {
    if (proyek.modeTataLetak === 'auto') return [];
    return elemenDaftar.filter(
      (el) => proyek.modeTataLetak === 'bebas' || el.modePosisi === 'bebas',
    );
  }, [elemenDaftar, proyek.modeTataLetak]);

  const tanganiJatuhKanvas = (e) => {
    e.preventDefault();
    setSeretAktif(false);
    const mentah = e.dataTransfer.getData('application/x-buatin-blok');
    if (!mentah) return;

    try {
      const paket = JSON.parse(mentah);
      const rect = refPapanEkspor.current?.getBoundingClientRect();
      let posisiJatuh = null;
      if (rect && proyek.modeTataLetak === 'bebas') {
        posisiJatuh = {
          x: Math.max(0, Math.round((e.clientX - rect.left) / skala - 80)),
          y: Math.max(0, Math.round((e.clientY - rect.top) / skala - 30)),
        };
      }
      padaTambahBlok(paket.tipe, paket.dataTambahan || {}, posisiJatuh);
    } catch {
      return;
    }
  };

  const mulaiSeretBebas = (e, el) => {
    if (e.button !== 0) return;
    if (e.target.closest('[data-handle-ubah-ukuran="true"]') || e.target.closest('button')) return;
    e.stopPropagation();
    padaPilihElemen(el.id);

    const awalX = e.clientX;
    const awalY = e.clientY;
    const asalX = el.x;
    const asalY = el.y;
    const elemenLain = elemenBebas.filter((item) => item.id !== el.id);

    const gerak = (ev) => {
      const dx = (ev.clientX - awalX) / skala;
      const dy = (ev.clientY - awalY) / skala;
      const hasil = hitungSnap(
        {
          x: Math.round(asalX + dx),
          y: Math.round(asalY + dy),
          lebar: el.lebar,
          tinggi: el.tinggi,
        },
        elemenLain,
        ukuran,
      );
      setGarisSnap({ v: hasil.garisVertikal, h: hasil.garisHorizontal });
      padaUbahElemen(el.id, { x: hasil.x, y: hasil.y });
    };

    const lepas = () => {
      setGarisSnap({ v: [], h: [] });
      window.removeEventListener('pointermove', gerak);
      window.removeEventListener('pointerup', lepas);
    };

    window.addEventListener('pointermove', gerak);
    window.addEventListener('pointerup', lepas);
  };

  const mulaiUbahUkuran = (e, el, arah) => {
    e.stopPropagation();
    e.preventDefault();
    padaPilihElemen(el.id);

    const awalX = e.clientX;
    const awalY = e.clientY;
    const lebarAwal = el.lebar;
    const tinggiAwal = el.tinggi;

    const gerak = (ev) => {
      const dx = (ev.clientX - awalX) / skala;
      const dy = (ev.clientY - awalY) / skala;
      const perubahan = {};
      if (arah === 'kanan' || arah === 'sudut') {
        const mentah = Math.round(lebarAwal + dx);
        const tersnap = Math.round(mentah / 4) * 4;
        perubahan.lebar = Math.max(84, Math.min(ukuran.lebar - el.x, tersnap));
      }
      if (arah === 'bawah' || arah === 'sudut') {
        const mentah = Math.round(tinggiAwal + dy);
        const tersnap = Math.round(mentah / 4) * 4;
        perubahan.tinggi = Math.max(44, tersnap);
      }
      padaUbahElemen(el.id, perubahan);
    };

    const lepas = () => {
      window.removeEventListener('pointermove', gerak);
      window.removeEventListener('pointerup', lepas);
    };

    window.addEventListener('pointermove', gerak);
    window.addEventListener('pointerup', lepas);
  };

  const bilahAksiElemen = (el, adalahBlok) => (
    <div className="aksi-elemen-terpilih" data-abaikan-ekspor="true">
      {adalahBlok ? (
        <>
          <button
            type="button"
            className="aksi-elemen-terpilih__btn"
            onClick={(e) => {
              e.stopPropagation();
              padaGeserUrutan(el.id, -1);
            }}
            aria-label="Naikkan elemen"
          >
            <ArrowUpIcon width={14} height={14} />
          </button>
          <button
            type="button"
            className="aksi-elemen-terpilih__btn"
            onClick={(e) => {
              e.stopPropagation();
              padaGeserUrutan(el.id, 1);
            }}
            aria-label="Turunkan elemen"
          >
            <ArrowDownIcon width={14} height={14} />
          </button>
        </>
      ) : null}
      <button
        type="button"
        className="aksi-elemen-terpilih__btn"
        onClick={(e) => {
          e.stopPropagation();
          padaDuplikatElemen(el.id);
        }}
        aria-label="Duplikat elemen"
      >
        <DocumentDuplicateIcon width={14} height={14} />
      </button>
      <button
        type="button"
        className="aksi-elemen-terpilih__btn aksi-elemen-terpilih__btn--bahaya"
        onClick={(e) => {
          e.stopPropagation();
          padaHapusElemen(el.id);
        }}
        aria-label="Hapus elemen"
      >
        <TrashIcon width={14} height={14} />
      </button>
    </div>
  );

  return (
    <main className="area-kanvas">
      <div className="bilah-kanvas">
        <div className="bilah-kanvas__info">
          <Pill varian="utama">{layarAktif?.nama || 'Beranda'}</Pill>
          <Pill>{ukuran.keterangan}</Pill>
          <Pill>{elemenDaftar.length} elemen</Pill>
        </div>

        <div className="bilah-kanvas__kontrol">
          {proyek.modeTataLetak !== 'bebas' ? (
            <TabSegmen
              nilai={String(proyek.kolomAuto)}
              padaUbah={(v) => padaUbahKolomAuto(Number(v))}
              labelAria="Jumlah kolom blok"
              pilihan={[
                { nilai: '1', label: '1 Kolom' },
                { nilai: '2', label: '2 Kolom' },
              ]}
            />
          ) : null}

          <TabSegmen
            nilai={modeZoom}
            padaUbah={setModeZoom}
            labelAria="Skala tampilan kanvas"
            pilihan={[
              { nilai: 'pas', label: 'Pas' },
              { nilai: '0.75', label: '75%' },
              { nilai: '1', label: '100%' },
            ]}
          />
        </div>
      </div>

      <div
        ref={refArea}
        className="kanvas-latar-titik"
        onClick={() => padaPilihElemen(null)}
      >
        <div
          className="kanvas-skala-wadah"
          style={{
            width: `${Math.round(ukuran.lebar * skala)}px`,
            minHeight: `${Math.round(ukuran.tinggi * skala)}px`,
          }}
        >
          <div
            className="kanvas-skala-dalam"
            style={{
              width: `${ukuran.lebar}px`,
              minHeight: `${ukuran.tinggi}px`,
              transform: `scale(${skala})`,
              transformOrigin: 'top left',
            }}
          >
            <div
              ref={refPapanEkspor}
              className={`kanvas-papan kanvas-papan--${proyek.targetPerangkat} kanvas-gaya-latar--${
                proyek.gayaGlobal.temaGaya
              }${seretAktif ? ' kanvas-papan--siap-jatuh' : ''}`}
              style={{
                width: `${ukuran.lebar}px`,
                minHeight: `${ukuran.tinggi}px`,
              }}
              onDragOver={(e) => {
                e.preventDefault();
                if (!seretAktif) setSeretAktif(true);
              }}
              onDragLeave={() => setSeretAktif(false)}
              onDrop={tanganiJatuhKanvas}
              onClick={(e) => {
                if (e.target === e.currentTarget) padaPilihElemen(null);
              }}
            >
              {elemenDaftar.length === 0 ? (
                <div className="kanvas-kosong" data-abaikan-ekspor="true">
                  <StateKosong
                    judul="Kanvas masih kosong"
                    deskripsi="Tarik komponen dari panel kiri atau klik tombol di bawah untuk mulai menyusun layar."
                    aksi={
                      <button
                        type="button"
                        className="ui-tombol ui-tombol--utama ui-tombol--ringkas"
                        onClick={padaBukaKatalog}
                      >
                        <PlusIcon width={18} height={18} />
                        <span>Tambah Komponen</span>
                      </button>
                    }
                  />
                </div>
              ) : null}

              {elemenBlok.length > 0 ? (
                <div
                  className={`kanvas-aliran${
                    proyek.kolomAuto === 2 ? ' kanvas-aliran--dua' : ''
                  }`}
                >
                  {elemenBlok.map((el) => {
                    const terpilih = el.id === elemenTerpilihId;
                    const jadiTarget = targetUrutId === el.id && idUrutSeret !== el.id;
                    return (
                      <div
                        key={el.id}
                        draggable
                        onDragStart={(e) => {
                          setIdUrutSeret(el.id);
                          e.dataTransfer.setData('application/x-buatin-urut', el.id);
                          e.dataTransfer.effectAllowed = 'move';
                        }}
                        onDragOver={(e) => {
                          if (!idUrutSeret) return;
                          e.preventDefault();
                          setTargetUrutId(el.id);
                        }}
                        onDrop={(e) => {
                          const sumberId = e.dataTransfer.getData('application/x-buatin-urut');
                          if (sumberId && sumberId !== el.id) {
                            e.preventDefault();
                            e.stopPropagation();
                            padaUrutkanElemen(sumberId, el.id);
                          }
                          setIdUrutSeret(null);
                          setTargetUrutId(null);
                        }}
                        onDragEnd={() => {
                          setIdUrutSeret(null);
                          setTargetUrutId(null);
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          padaPilihElemen(el.id);
                        }}
                        className={`kanvas-item${terpilih ? ' kanvas-item--terpilih' : ''}${
                          jadiTarget ? ' kanvas-item--target-urut' : ''
                        }${
                          proyek.kolomAuto === 2 && el.rentangKolom === 2
                            ? ' kanvas-item--penuh'
                            : ''
                        }`}
                      >
                        {terpilih ? bilahAksiElemen(el, true) : null}
                        <PengisiElemen
                          elemen={el}
                          gayaGlobal={proyek.gayaGlobal}
                          modeGelap={modeGelap}
                        />
                      </div>
                    );
                  })}
                </div>
              ) : null}

              {elemenBebas.map((el) => {
                const terpilih = el.id === elemenTerpilihId;
                return (
                  <div
                    key={el.id}
                    className={`kanvas-item kanvas-item--bebas${
                      terpilih ? ' kanvas-item--terpilih' : ''
                    }`}
                    style={{
                      left: `${el.x}px`,
                      top: `${el.y}px`,
                      width: `${el.lebar}px`,
                      minHeight: `${el.tinggi}px`,
                    }}
                    onPointerDown={(e) => mulaiSeretBebas(e, el)}
                    onClick={(e) => {
                      e.stopPropagation();
                      padaPilihElemen(el.id);
                    }}
                  >
                    {terpilih ? bilahAksiElemen(el, false) : null}
                    <PengisiElemen
                      elemen={el}
                      gayaGlobal={proyek.gayaGlobal}
                      modeGelap={modeGelap}
                    />
                    {terpilih ? (
                      <>
                        <div
                          data-abaikan-ekspor="true"
                          data-handle-ubah-ukuran="true"
                          className="pegangan-ukuran pegangan-ukuran--kanan"
                          onPointerDown={(e) => mulaiUbahUkuran(e, el, 'kanan')}
                        />
                        <div
                          data-abaikan-ekspor="true"
                          data-handle-ubah-ukuran="true"
                          className="pegangan-ukuran pegangan-ukuran--bawah"
                          onPointerDown={(e) => mulaiUbahUkuran(e, el, 'bawah')}
                        />
                        <div
                          data-abaikan-ekspor="true"
                          data-handle-ubah-ukuran="true"
                          className="pegangan-ukuran pegangan-ukuran--sudut"
                          onPointerDown={(e) => mulaiUbahUkuran(e, el, 'sudut')}
                        />
                      </>
                    ) : null}
                  </div>
                );
              })}

              {garisSnap.v.map((posX, idx) => (
                <div
                  key={`sv-${idx}`}
                  data-abaikan-ekspor="true"
                  className="garis-snap garis-snap--vertikal"
                  style={{ left: `${posX}px` }}
                />
              ))}
              {garisSnap.h.map((posY, idx) => (
                <div
                  key={`sh-${idx}`}
                  data-abaikan-ekspor="true"
                  className="garis-snap garis-snap--horizontal"
                  style={{ top: `${posY}px` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
