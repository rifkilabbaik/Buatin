import { useEffect, useMemo, useRef, useState } from 'react';
import { Lembar, PenyediaToast, TabSegmen, gunakanToast } from '@bersama/ui';
import { terapkanTemaAplikasi } from '@bersama/palet.js';
import { buatElemenDariTipe, buatId, buatProyekBawaan } from './data/proyekBawaan.js';
import { UKURAN_PERANGKAT } from './data/daftarGaya.js';
import {
  muatPengaturan,
  muatProyek,
  simpanPengaturan,
  simpanProyek,
} from './utilitas/penyimpanan.js';
import BilahAtas from './komponen/BilahAtas.jsx';
import MenuBawahHp from './komponen/MenuBawahHp.jsx';
import PanelKomponen from './komponen/PanelKomponen.jsx';
import AreaKanvas from './komponen/AreaKanvas.jsx';
import PanelProperti from './komponen/PanelProperti.jsx';
import PengelolaLayar from './komponen/PengelolaLayar.jsx';
import PanelEkspor from './komponen/PanelEkspor.jsx';
import HalamanPengaturan from './komponen/HalamanPengaturan.jsx';

function susunKoordinatRapi(daftarElemen, targetPerangkat) {
  const ukuran = UKURAN_PERANGKAT[targetPerangkat] || UKURAN_PERANGKAT.hp;
  let yBerikut = 16;
  return daftarElemen.map((el) => {
    const lebar = Math.min(el.lebar || ukuran.lebar - 32, ukuran.lebar - 32);
    const x = Math.min(el.x ?? 16, Math.max(0, ukuran.lebar - lebar));
    const y = el.y ?? yBerikut;
    yBerikut = Math.max(yBerikut, y + (el.tinggi || 120) + 14);
    return { ...el, x, y, lebar };
  });
}

function EditorBuatin() {
  const toast = gunakanToast();
  const refPapanEkspor = useRef(null);

  const [pengaturan, setPengaturan] = useState(() => muatPengaturan());
  const [proyek, setProyek] = useState(() => muatProyek());
  const [modeGelap, setModeGelap] = useState(false);
  const [elemenTerpilihId, setElemenTerpilihId] = useState(null);

  const [layarTerbuka, setLayarTerbuka] = useState(false);
  const [eksporTerbuka, setEksporTerbuka] = useState(false);
  const [pengaturanTerbuka, setPengaturanTerbuka] = useState(false);
  const [lembarHp, setLembarHp] = useState(null);

  const [eventPasang, setEventPasang] = useState(null);
  const [sudahTerpasang, setSudahTerpasang] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia?.('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    );
  });

  const adalahSafariIos = useMemo(() => {
    if (typeof navigator === 'undefined') return false;
    const ua = navigator.userAgent;
    const ios = /iPad|iPhone|iPod/.test(ua);
    const safari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
    return ios && safari;
  }, []);

  useEffect(() => {
    const aktifGelap = terapkanTemaAplikasi(pengaturan);
    setModeGelap(aktifGelap);
    simpanPengaturan(pengaturan);

    if (pengaturan.tema !== 'otomatis' || !window.matchMedia) return undefined;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const saatBerubah = () => setModeGelap(terapkanTemaAplikasi(pengaturan));
    media.addEventListener?.('change', saatBerubah);
    return () => media.removeEventListener?.('change', saatBerubah);
  }, [pengaturan]);

  useEffect(() => {
    simpanProyek(proyek);
  }, [proyek]);

  useEffect(() => {
    const tanganiSebelumPasang = (e) => {
      e.preventDefault();
      setEventPasang(e);
    };
    const tanganiTerpasang = () => {
      setSudahTerpasang(true);
      setEventPasang(null);
    };
    window.addEventListener('beforeinstallprompt', tanganiSebelumPasang);
    window.addEventListener('appinstalled', tanganiTerpasang);
    return () => {
      window.removeEventListener('beforeinstallprompt', tanganiSebelumPasang);
      window.removeEventListener('appinstalled', tanganiTerpasang);
    };
  }, []);

  const layarAktif = useMemo(
    () => proyek.daftarLayar.find((l) => l.id === proyek.layarAktifId) || proyek.daftarLayar[0],
    [proyek.daftarLayar, proyek.layarAktifId],
  );

  const elemenTerpilih = useMemo(
    () => layarAktif?.elemen.find((el) => el.id === elemenTerpilihId) || null,
    [layarAktif, elemenTerpilihId],
  );

  const perbaruiLayarAktif = (pengubah) => {
    setProyek((prev) => ({
      ...prev,
      daftarLayar: prev.daftarLayar.map((layar) =>
        layar.id === prev.layarAktifId ? pengubah(layar) : layar,
      ),
    }));
  };

  const ubahPerangkat = (targetBaru) => {
    setProyek((prev) => {
      const ukuranBaru = UKURAN_PERANGKAT[targetBaru] || UKURAN_PERANGKAT.hp;
      return {
        ...prev,
        targetPerangkat: targetBaru,
        kolomAuto: targetBaru === 'desktop' ? 2 : 1,
        daftarLayar: prev.daftarLayar.map((layar) => ({
          ...layar,
          elemen: layar.elemen.map((el) => ({
            ...el,
            lebar: Math.min(el.lebar, ukuranBaru.lebar - 32),
            x: Math.min(el.x, Math.max(0, ukuranBaru.lebar - 100)),
          })),
        })),
      };
    });
  };

  const ubahModeTataLetak = (modeBaru) => {
    setProyek((prev) => ({
      ...prev,
      modeTataLetak: modeBaru,
      daftarLayar:
        modeBaru === 'bebas'
          ? prev.daftarLayar.map((layar) => ({
              ...layar,
              elemen: susunKoordinatRapi(layar.elemen, prev.targetPerangkat),
            }))
          : prev.daftarLayar,
    }));
  };

  const tambahBlok = (tipe, dataTambahan = {}, posisiJatuh = null) => {
    const daftarSekarang = layarAktif?.elemen || [];
    const yTerakhir = daftarSekarang.reduce(
      (maks, el) => Math.max(maks, (el.y || 0) + (el.tinggi || 100) + 14),
      16,
    );

    const elemenBaru = buatElemenDariTipe(
      tipe,
      proyek.targetPerangkat,
      posisiJatuh?.y ?? yTerakhir,
      dataTambahan,
      {
        x: posisiJatuh?.x,
        modePosisi: proyek.modeTataLetak === 'bebas' ? 'bebas' : 'blok',
      },
    );

    perbaruiLayarAktif((layar) => ({
      ...layar,
      elemen: [...layar.elemen, elemenBaru],
    }));
    setElemenTerpilihId(elemenBaru.id);
    setLembarHp(null);
    toast('Komponen ditambahkan ke kanvas.', { varian: 'sukses', durasi: 1800 });
  };

  const ubahElemen = (id, perubahan) => {
    perbaruiLayarAktif((layar) => ({
      ...layar,
      elemen: layar.elemen.map((el) => (el.id === id ? { ...el, ...perubahan } : el)),
    }));
  };

  const ubahDataElemen = (id, perubahanData) => {
    perbaruiLayarAktif((layar) => ({
      ...layar,
      elemen: layar.elemen.map((el) =>
        el.id === id ? { ...el, data: { ...el.data, ...perubahanData } } : el,
      ),
    }));
  };

  const ubahGayaElemen = (id, perubahanGaya) => {
    perbaruiLayarAktif((layar) => ({
      ...layar,
      elemen: layar.elemen.map((el) =>
        el.id === id ? { ...el, gaya: { ...el.gaya, ...perubahanGaya } } : el,
      ),
    }));
  };

  const ubahGayaGlobal = (perubahan) => {
    setProyek((prev) => ({
      ...prev,
      gayaGlobal: { ...prev.gayaGlobal, ...perubahan },
      daftarLayar: prev.daftarLayar.map((layar) => ({
        ...layar,
        elemen: layar.elemen.map((el) => {
          const gayaBersih = { ...el.gaya };
          for (const kunci of Object.keys(perubahan)) {
            gayaBersih[kunci] = kunci === 'warnaUtama' ? '' : null;
          }
          return { ...el, gaya: gayaBersih };
        }),
      })),
    }));
  };

  const urutkanElemen = (sumberId, targetId) => {
    perbaruiLayarAktif((layar) => {
      const daftar = [...layar.elemen];
      const idxSumber = daftar.findIndex((el) => el.id === sumberId);
      const idxTarget = daftar.findIndex((el) => el.id === targetId);
      if (idxSumber < 0 || idxTarget < 0 || idxSumber === idxTarget) return layar;
      const [dipindah] = daftar.splice(idxSumber, 1);
      daftar.splice(idxTarget, 0, dipindah);
      return { ...layar, elemen: daftar };
    });
  };

  const geserUrutan = (id, arah) => {
    perbaruiLayarAktif((layar) => {
      const daftar = [...layar.elemen];
      const idx = daftar.findIndex((el) => el.id === id);
      const baru = idx + arah;
      if (idx < 0 || baru < 0 || baru >= daftar.length) return layar;
      const [dipindah] = daftar.splice(idx, 1);
      daftar.splice(baru, 0, dipindah);
      return { ...layar, elemen: daftar };
    });
  };

  const duplikatElemen = (id) => {
    const asal = layarAktif?.elemen.find((el) => el.id === id);
    if (!asal) return;
    const salinan = {
      ...structuredClone(asal),
      id: buatId('el'),
      x: (asal.x || 16) + 18,
      y: (asal.y || 16) + 24,
    };
    perbaruiLayarAktif((layar) => {
      const idx = layar.elemen.findIndex((el) => el.id === id);
      const daftar = [...layar.elemen];
      daftar.splice(idx + 1, 0, salinan);
      return { ...layar, elemen: daftar };
    });
    setElemenTerpilihId(salinan.id);
    toast('Elemen diduplikat.', { durasi: 1800 });
  };

  const hapusElemen = (id) => {
    perbaruiLayarAktif((layar) => ({
      ...layar,
      elemen: layar.elemen.filter((el) => el.id !== id),
    }));
    if (elemenTerpilihId === id) setElemenTerpilihId(null);
    toast('Elemen dihapus.', { durasi: 1800 });
  };

  const pilihIkonDariPanel = (itemIkon) => {
    if (elemenTerpilih) {
      ubahDataElemen(elemenTerpilih.id, { ikon: itemIkon.id });
      toast(`Ikon diganti ke ${itemIkon.label}.`, { durasi: 1800 });
      setLembarHp(null);
    } else {
      tambahBlok('blok-ikon', {
        judul: itemIkon.label,
        subjudul: 'Lencana ikon',
        ikon: itemIkon.id,
      });
    }
  };

  const terapkanFontDariPanel = (perubahanFont) => {
    if (elemenTerpilih) {
      ubahGayaElemen(elemenTerpilih.id, perubahanFont);
      toast('Font elemen diperbarui.', { durasi: 1800 });
    } else {
      ubahGayaGlobal(perubahanFont);
      toast('Font seluruh kanvas diperbarui.', { durasi: 1800 });
    }
  };

  const tambahLayar = (nama) => {
    const layarBaru = {
      id: buatId('layar'),
      nama,
      elemen: [],
    };
    setProyek((prev) => ({
      ...prev,
      layarAktifId: layarBaru.id,
      daftarLayar: [...prev.daftarLayar, layarBaru],
    }));
    setElemenTerpilihId(null);
    toast(`Layar "${nama}" dibuat.`, { varian: 'sukses' });
  };

  const duplikatLayar = (id) => {
    const asal = proyek.daftarLayar.find((l) => l.id === id);
    if (!asal) return;
    const layarSalinan = {
      id: buatId('layar'),
      nama: `${asal.nama} Salinan`,
      elemen: asal.elemen.map((el) => ({
        ...structuredClone(el),
        id: buatId('el'),
      })),
    };
    setProyek((prev) => ({
      ...prev,
      layarAktifId: layarSalinan.id,
      daftarLayar: [...prev.daftarLayar, layarSalinan],
    }));
    setElemenTerpilihId(null);
    toast(`Layar "${asal.nama}" diduplikat.`, { varian: 'sukses' });
  };

  const gantiNamaLayar = (id, namaBaru) => {
    setProyek((prev) => ({
      ...prev,
      daftarLayar: prev.daftarLayar.map((l) => (l.id === id ? { ...l, nama: namaBaru } : l)),
    }));
  };

  const hapusLayar = (id) => {
    setProyek((prev) => {
      if (prev.daftarLayar.length <= 1) return prev;
      const sisa = prev.daftarLayar.filter((l) => l.id !== id);
      const aktifBaru = prev.layarAktifId === id ? sisa[0].id : prev.layarAktifId;
      return { ...prev, layarAktifId: aktifBaru, daftarLayar: sisa };
    });
    setElemenTerpilihId(null);
    toast('Layar dihapus.');
  };

  const pasangPwa = async () => {
    if (!eventPasang) return;
    eventPasang.prompt();
    const pilihan = await eventPasang.userChoice;
    if (pilihan?.outcome === 'accepted') {
      setSudahTerpasang(true);
      toast('Buatin mulai dipasang di perangkat.', { varian: 'sukses' });
    }
    setEventPasang(null);
  };

  const tabMenuBawahAktif = eksporTerbuka
    ? 'ekspor'
    : lembarHp === 'elemen'
      ? 'elemen'
      : lembarHp === 'gaya'
        ? 'gaya'
        : 'kanvas';

  const kontenKomponen = (
    <PanelKomponen
      setIkonAktif={proyek.gayaGlobal.setIkon}
      adaElemenTerpilih={Boolean(elemenTerpilih)}
      padaTambahBlok={tambahBlok}
      padaPilihIkon={pilihIkonDariPanel}
      padaUbahSetIkonGlobal={(setIkon) => {
        ubahGayaGlobal({ setIkon });
        toast('Set ikon kanvas diperbarui.', { durasi: 1800 });
      }}
      padaTerapkanFont={terapkanFontDariPanel}
    />
  );

  const kontenProperti = (
    <PanelProperti
      proyek={proyek}
      elemenTerpilih={elemenTerpilih}
      warnaUtamaAplikasi={pengaturan.warnaUtama}
      padaUbahGayaGlobal={ubahGayaGlobal}
      padaUbahElemen={ubahElemen}
      padaUbahDataElemen={ubahDataElemen}
      padaUbahGayaElemen={ubahGayaElemen}
      padaDuplikatElemen={duplikatElemen}
      padaHapusElemen={hapusElemen}
      padaGeserUrutan={geserUrutan}
    />
  );

  return (
    <div className="aplikasi">
      <BilahAtas
        proyek={proyek}
        layarAktif={layarAktif}
        padaUbahPerangkat={ubahPerangkat}
        padaUbahMode={ubahModeTataLetak}
        padaBukaLayar={() => setLayarTerbuka(true)}
        padaBukaEkspor={() => setEksporTerbuka(true)}
        padaBukaPengaturan={() => setPengaturanTerbuka(true)}
      />

      <div className="bilah-kontrol-hp">
        <TabSegmen
          nilai={proyek.targetPerangkat}
          padaUbah={ubahPerangkat}
          labelAria="Ukuran kanvas HP"
          pilihan={[
            { nilai: 'hp', label: 'HP' },
            { nilai: 'desktop', label: 'Desktop' },
          ]}
        />
        <TabSegmen
          nilai={proyek.modeTataLetak}
          padaUbah={ubahModeTataLetak}
          labelAria="Mode tata letak HP"
          pilihan={[
            { nilai: 'auto', label: 'Auto' },
            { nilai: 'bebas', label: 'Bebas' },
            { nilai: 'gabungan', label: 'Gabung' },
          ]}
        />
      </div>

      <div className="ruang-kerja">
        <aside className="panel-samping panel-samping--kiri" aria-label="Komponen">
          {kontenKomponen}
        </aside>

        <AreaKanvas
          proyek={proyek}
          layarAktif={layarAktif}
          elemenTerpilihId={elemenTerpilihId}
          modeGelap={modeGelap}
          refPapanEkspor={refPapanEkspor}
          padaPilihElemen={setElemenTerpilihId}
          padaTambahBlok={tambahBlok}
          padaUbahKolomAuto={(kolomAuto) => setProyek((prev) => ({ ...prev, kolomAuto }))}
          padaUbahElemen={ubahElemen}
          padaUrutkanElemen={urutkanElemen}
          padaDuplikatElemen={duplikatElemen}
          padaHapusElemen={hapusElemen}
          padaGeserUrutan={geserUrutan}
          padaBukaKatalog={() => setLembarHp('elemen')}
        />

        <aside className="panel-samping panel-samping--kanan" aria-label="Properti">
          {kontenProperti}
        </aside>
      </div>

      <MenuBawahHp
        tabAktif={tabMenuBawahAktif}
        padaTambahCepat={() => setLembarHp('elemen')}
        padaPilihTab={(id) => {
          if (id === 'kanvas') {
            setLembarHp(null);
            setEksporTerbuka(false);
          } else if (id === 'elemen') {
            setEksporTerbuka(false);
            setLembarHp('elemen');
          } else if (id === 'gaya') {
            setEksporTerbuka(false);
            setLembarHp('gaya');
          } else if (id === 'ekspor') {
            setLembarHp(null);
            setEksporTerbuka(true);
          }
        }}
      />

      <Lembar
        terbuka={lembarHp === 'elemen'}
        padaTutup={() => setLembarHp(null)}
        judul="Komponen dan Aset"
        batasLebar={900}
      >
        {kontenKomponen}
      </Lembar>

      <Lembar
        terbuka={lembarHp === 'gaya'}
        padaTutup={() => setLembarHp(null)}
        judul="Properti dan Gaya"
        batasLebar={900}
      >
        {kontenProperti}
      </Lembar>

      <PengelolaLayar
        terbuka={layarTerbuka}
        padaTutup={() => setLayarTerbuka(false)}
        proyek={proyek}
        padaUbahNamaProyek={(nama) => setProyek((prev) => ({ ...prev, nama }))}
        padaPilihLayar={(id) => {
          setProyek((prev) => ({ ...prev, layarAktifId: id }));
          setElemenTerpilihId(null);
        }}
        padaTambahLayar={tambahLayar}
        padaDuplikatLayar={duplikatLayar}
        padaGantiNamaLayar={gantiNamaLayar}
        padaHapusLayar={hapusLayar}
      />

      <PanelEkspor
        terbuka={eksporTerbuka}
        padaTutup={() => setEksporTerbuka(false)}
        proyek={proyek}
        layarAktif={layarAktif}
        pengaturan={pengaturan}
        modeGelap={modeGelap}
        refPapanEkspor={refPapanEkspor}
        padaImporProyek={(proyekBaru) => {
          setProyek(proyekBaru);
          setElemenTerpilihId(null);
        }}
        padaResetProyek={() => {
          setProyek(buatProyekBawaan());
          setElemenTerpilihId(null);
          toast('Proyek dikembalikan ke contoh bawaan.');
        }}
      />

      <HalamanPengaturan
        terbuka={pengaturanTerbuka}
        padaTutup={() => setPengaturanTerbuka(false)}
        pengaturan={pengaturan}
        padaUbahPengaturan={(ubah) => setPengaturan((prev) => ({ ...prev, ...ubah }))}
        eventPasang={eventPasang}
        sudahTerpasang={sudahTerpasang}
        adalahSafariIos={adalahSafariIos}
        padaPasangPwa={pasangPwa}
      />
    </div>
  );
}

export default function Aplikasi() {
  return (
    <PenyediaToast>
      <EditorBuatin />
    </PenyediaToast>
  );
}
