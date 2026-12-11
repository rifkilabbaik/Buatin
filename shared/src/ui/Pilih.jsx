import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CheckIcon, ChevronDownIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';

export default function Pilih({
  nilai,
  pilihan = [],
  padaUbah,
  label,
  tempatPenampung = 'Pilih opsi',
  nonaktif = false,
  renderOpsi,
  kelasTambahan = '',
}) {
  const idLabel = useId();
  const idDaftar = useId();
  const [terbuka, setTerbuka] = useState(false);
  const [kataCari, setKataCari] = useState('');
  const [indeksSorot, setIndeksSorot] = useState(0);
  const [posisi, setPosisi] = useState({ atas: 0, kiri: 0, lebar: 220 });

  const refPemicu = useRef(null);
  const refMenu = useRef(null);
  const refCari = useRef(null);

  const tampilkanCari = pilihan.length > 6;

  const pilihanTerfilter = useMemo(() => {
    const kueri = kataCari.trim().toLowerCase();
    if (!kueri) return pilihan;
    return pilihan.filter((item) => {
      const teks = `${item.label || ''} ${item.keterangan || ''}`.toLowerCase();
      return teks.includes(kueri);
    });
  }, [pilihan, kataCari]);

  const terpilih = useMemo(
    () => pilihan.find((item) => item.nilai === nilai) || null,
    [pilihan, nilai],
  );

  const hitungPosisi = () => {
    const tombol = refPemicu.current;
    if (!tombol) return;
    const rect = tombol.getBoundingClientRect();
    const tinggiMenuPerkiraan = tampilkanCari ? 310 : Math.min(pilihan.length * 42 + 20, 270);
    const ruangBawah = window.innerHeight - rect.bottom;
    const bukaKeAtas = ruangBawah < tinggiMenuPerkiraan && rect.top > ruangBawah;
    const lebar = Math.max(rect.width, 190);
    const kiri = Math.min(Math.max(8, rect.left), window.innerWidth - lebar - 8);
    const atas = bukaKeAtas ? Math.max(8, rect.top - tinggiMenuPerkiraan - 6) : rect.bottom + 6;
    setPosisi({ atas, kiri, lebar });
  };

  useEffect(() => {
    if (!terbuka) return undefined;
    hitungPosisi();

    const indeksAktif = pilihanTerfilter.findIndex((item) => item.nilai === nilai);
    setIndeksSorot(indeksAktif >= 0 ? indeksAktif : 0);

    if (tampilkanCari) {
      requestAnimationFrame(() => refCari.current?.focus());
    }

    const saatKlikLuar = (e) => {
      if (refPemicu.current?.contains(e.target) || refMenu.current?.contains(e.target)) return;
      setTerbuka(false);
    };

    const saatGulirAtauUbahUkuran = () => hitungPosisi();

    document.addEventListener('mousedown', saatKlikLuar);
    window.addEventListener('resize', saatGulirAtauUbahUkuran);
    window.addEventListener('scroll', saatGulirAtauUbahUkuran, true);

    return () => {
      document.removeEventListener('mousedown', saatKlikLuar);
      window.removeEventListener('resize', saatGulirAtauUbahUkuran);
      window.removeEventListener('scroll', saatGulirAtauUbahUkuran, true);
    };
  }, [terbuka]);

  useEffect(() => {
    if (indeksSorot >= pilihanTerfilter.length) {
      setIndeksSorot(0);
    }
  }, [pilihanTerfilter.length, indeksSorot]);

  const tutupMenu = () => {
    setTerbuka(false);
    setKataCari('');
    refPemicu.current?.focus();
  };

  const pilihItem = (item) => {
    if (!item || item.nonaktif) return;
    padaUbah?.(item.nilai, item);
    tutupMenu();
  };

  const tanganiTombolKeyboard = (e) => {
    if (!terbuka) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (!nonaktif) setTerbuka(true);
      }
      return;
    }

    if (e.key === 'Escape') {
      e.preventDefault();
      tutupMenu();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (pilihanTerfilter.length > 0) {
        setIndeksSorot((prev) => (prev + 1) % pilihanTerfilter.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (pilihanTerfilter.length > 0) {
        setIndeksSorot((prev) => (prev - 1 + pilihanTerfilter.length) % pilihanTerfilter.length);
      }
    } else if (e.key === 'Home') {
      e.preventDefault();
      setIndeksSorot(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setIndeksSorot(Math.max(0, pilihanTerfilter.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      pilihItem(pilihanTerfilter[indeksSorot]);
    } else if (e.key === 'Tab') {
      setTerbuka(false);
      setKataCari('');
    }
  };

  return (
    <div className={kelasTambahan}>
      {label ? (
        <label id={idLabel} className="ui-label">
          {label}
        </label>
      ) : null}
      <button
        ref={refPemicu}
        type="button"
        disabled={nonaktif}
        className="ui-pilih__pemicu"
        aria-haspopup="listbox"
        aria-expanded={terbuka}
        aria-controls={terbuka ? idDaftar : undefined}
        aria-labelledby={label ? idLabel : undefined}
        onClick={() => !nonaktif && setTerbuka((v) => !v)}
        onKeyDown={tanganiTombolKeyboard}
      >
        <span className="ui-pilih__teks">
          {terpilih ? (renderOpsi ? renderOpsi(terpilih, true) : terpilih.label) : tempatPenampung}
        </span>
        <ChevronDownIcon className="ui-pilih__panah" aria-hidden="true" />
      </button>

      {terbuka && typeof document !== 'undefined'
        ? createPortal(
            <div
              ref={refMenu}
              className="ui-pilih__menu"
              style={{
                top: `${posisi.atas}px`,
                left: `${posisi.kiri}px`,
                width: `${posisi.lebar}px`,
              }}
              onKeyDown={tanganiTombolKeyboard}
            >
              {tampilkanCari ? (
                <div className="ui-pilih__cari-bungkus">
                  <MagnifyingGlassIcon className="ui-pilih__cari-ikon" aria-hidden="true" />
                  <input
                    ref={refCari}
                    type="text"
                    className="ui-pilih__cari"
                    value={kataCari}
                    onChange={(e) => {
                      setKataCari(e.target.value);
                      setIndeksSorot(0);
                    }}
                    placeholder="Cari pilihan..."
                    aria-label="Cari pilihan"
                  />
                </div>
              ) : null}

              <ul id={idDaftar} role="listbox" className="ui-pilih__daftar">
                {pilihanTerfilter.length === 0 ? (
                  <li className="ui-pilih__kosong">Tidak ditemukan</li>
                ) : (
                  pilihanTerfilter.map((item, idx) => {
                    const aktif = item.nilai === nilai;
                    const tersorot = idx === indeksSorot;
                    return (
                      <li key={String(item.nilai)} role="option" aria-selected={aktif}>
                        <button
                          type="button"
                          disabled={item.nonaktif}
                          className={`ui-pilih__opsi${aktif ? ' ui-pilih__opsi--terpilih' : ''}${
                            tersorot ? ' ui-pilih__opsi--sorot' : ''
                          }`}
                          onMouseEnter={() => setIndeksSorot(idx)}
                          onClick={() => pilihItem(item)}
                        >
                          <span className="ui-pilih__teks">
                            {renderOpsi ? renderOpsi(item, false) : item.label}
                          </span>
                          {aktif ? <CheckIcon width={16} height={16} aria-hidden="true" /> : null}
                        </button>
                      </li>
                    );
                  })
                )}
              </ul>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
