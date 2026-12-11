import { useEffect, useRef, useState } from 'react';
import {
  WARNA_UTAMA_BAWAAN,
  hexKeHsv,
  hsvKeHex,
  normalisasiHex,
} from '../palet.js';

export default function PemilihWarna({
  nilai = WARNA_UTAMA_BAWAAN,
  padaUbah,
  label,
  tampilkanBawaan = true,
  tombolTambahan,
}) {
  const warnaValid = normalisasiHex(nilai) || WARNA_UTAMA_BAWAAN;
  const [hsv, setHsv] = useState(() => hexKeHsv(warnaValid));
  const [teksHex, setTeksHex] = useState(warnaValid);

  const refBidang = useRef(null);
  const refRona = useRef(null);

  useEffect(() => {
    const normal = normalisasiHex(nilai);
    if (!normal) return;
    setTeksHex(normal);
    const baru = hexKeHsv(normal);
    setHsv((prev) => ({
      h: baru.s === 0 ? prev.h : baru.h,
      s: baru.s,
      v: baru.v,
    }));
  }, [nilai]);

  const kirimWarna = (h, s, v) => {
    setHsv({ h, s, v });
    const hex = hsvKeHex(h, s, v);
    setTeksHex(hex);
    padaUbah?.(hex);
  };

  const perbaruiDariBidang = (clientX, clientY) => {
    const rect = refBidang.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const s = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    const v = Math.min(100, Math.max(0, (1 - (clientY - rect.top) / rect.height) * 100));
    kirimWarna(hsv.h, s, v);
  };

  const perbaruiDariRona = (clientX) => {
    const rect = refRona.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const h = Math.min(360, Math.max(0, ((clientX - rect.left) / rect.width) * 360));
    kirimWarna(h, hsv.s, hsv.v);
  };

  const mulaiSeretBidang = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    perbaruiDariBidang(e.clientX, e.clientY);
    const gerak = (ev) => perbaruiDariBidang(ev.clientX, ev.clientY);
    const lepas = () => {
      window.removeEventListener('pointermove', gerak);
      window.removeEventListener('pointerup', lepas);
    };
    window.addEventListener('pointermove', gerak);
    window.addEventListener('pointerup', lepas);
  };

  const mulaiSeretRona = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    perbaruiDariRona(e.clientX);
    const gerak = (ev) => perbaruiDariRona(ev.clientX);
    const lepas = () => {
      window.removeEventListener('pointermove', gerak);
      window.removeEventListener('pointerup', lepas);
    };
    window.addEventListener('pointermove', gerak);
    window.addEventListener('pointerup', lepas);
  };

  const latarRona = hsvKeHex(hsv.h, 100, 100);

  return (
    <div className="ui-warna">
      {label ? <span className="ui-label">{label}</span> : null}

      <div className="ui-warna__baris-atas">
        <div className="ui-warna__pratinjau">
          <span
            className="ui-warna__kotak-contoh"
            style={{ backgroundColor: warnaValid }}
            aria-hidden="true"
          />
          <span style={{ fontSize: 'var(--teks-xs)', color: 'var(--teks-sekunder)' }}>
            {warnaValid}
          </span>
        </div>

        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {tampilkanBawaan ? (
            <button
              type="button"
              className="ui-tombol ui-tombol--halus ui-tombol--ringkas"
              onClick={() => padaUbah?.(WARNA_UTAMA_BAWAAN)}
            >
              <span
                style={{
                  width: '0.85rem',
                  height: '0.85rem',
                  borderRadius: '50%',
                  backgroundColor: WARNA_UTAMA_BAWAAN,
                  display: 'inline-block',
                }}
                aria-hidden="true"
              />
              <span>Biru Bawaan</span>
            </button>
          ) : null}
          {tombolTambahan}
        </div>
      </div>

      <div
        ref={refBidang}
        className="ui-warna__bidang"
        style={{ backgroundColor: latarRona }}
        onPointerDown={mulaiSeretBidang}
        role="slider"
        tabIndex={0}
        aria-label="Kecerahan dan kepekatan warna"
        aria-valuetext={`Kepekatan ${Math.round(hsv.s)}%, kecerahan ${Math.round(hsv.v)}%`}
        onKeyDown={(e) => {
          const langkah = 4;
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            kirimWarna(hsv.h, Math.min(100, hsv.s + langkah), hsv.v);
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            kirimWarna(hsv.h, Math.max(0, hsv.s - langkah), hsv.v);
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            kirimWarna(hsv.h, hsv.s, Math.min(100, hsv.v + langkah));
          } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            kirimWarna(hsv.h, hsv.s, Math.max(0, hsv.v - langkah));
          }
        }}
      >
        <div className="ui-warna__lapis-putih" />
        <div className="ui-warna__lapis-hitam" />
        <div
          className="ui-warna__bidik"
          style={{
            left: `${hsv.s}%`,
            top: `${100 - hsv.v}%`,
            backgroundColor: warnaValid,
          }}
        />
      </div>

      <div
        ref={refRona}
        className="ui-warna__rona-bungkus"
        onPointerDown={mulaiSeretRona}
        role="slider"
        tabIndex={0}
        aria-label="Pita rona warna"
        aria-valuemin={0}
        aria-valuemax={360}
        aria-valuenow={Math.round(hsv.h)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            kirimWarna((hsv.h + 8) % 360, hsv.s, hsv.v);
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            kirimWarna((hsv.h - 8 + 360) % 360, hsv.s, hsv.v);
          }
        }}
      >
        <div
          className="ui-warna__rona-pegangan"
          style={{
            left: `${(hsv.h / 360) * 100}%`,
            backgroundColor: latarRona,
          }}
        />
      </div>

      <div className="ui-warna__hex-baris">
        <input
          type="text"
          className="ui-isian ui-warna__hex-input"
          value={teksHex}
          maxLength={7}
          aria-label="Kode hex warna"
          onChange={(e) => {
            const mentah = e.target.value;
            setTeksHex(mentah);
            const normal = normalisasiHex(mentah);
            if (normal) {
              padaUbah?.(normal);
            }
          }}
          onBlur={() => {
            const normal = normalisasiHex(teksHex);
            setTeksHex(normal || warnaValid);
          }}
        />
      </div>
    </div>
  );
}
