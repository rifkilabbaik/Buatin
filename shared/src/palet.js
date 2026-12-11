export const WARNA_UTAMA_BAWAAN = '#2563EB';

function jepit(nilai, min, maks) {
  return Math.min(maks, Math.max(min, nilai));
}

export function normalisasiHex(masukan) {
  if (typeof masukan !== 'string') return WARNA_UTAMA_BAWAAN;
  const bersih = masukan.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(bersih)) {
    return `#${bersih
      .split('')
      .map((kar) => kar + kar)
      .join('')
      .toUpperCase()}`;
  }
  if (/^[0-9a-fA-F]{6}$/.test(bersih)) {
    return `#${bersih.toUpperCase()}`;
  }
  return null;
}

export function validasiHex(masukan) {
  return normalisasiHex(masukan) !== null;
}

export function hexKeRgb(hex) {
  const normal = normalisasiHex(hex) || WARNA_UTAMA_BAWAAN;
  const angka = parseInt(normal.slice(1), 16);
  return {
    r: (angka >> 16) & 255,
    g: (angka >> 8) & 255,
    b: angka & 255,
  };
}

export function rgbKeHex(r, g, b) {
  const keBagian = (n) => jepit(Math.round(n), 0, 255).toString(16).padStart(2, '0');
  return `#${keBagian(r)}${keBagian(g)}${keBagian(b)}`.toUpperCase();
}

export function rgbKeHsl(r, g, b) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const maks = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (maks + min) / 2;
  let h = 0;
  let s = 0;

  if (maks !== min) {
    const selisih = maks - min;
    s = l > 0.5 ? selisih / (2 - maks - min) : selisih / (maks + min);
    if (maks === rn) {
      h = (gn - bn) / selisih + (gn < bn ? 6 : 0);
    } else if (maks === gn) {
      h = (bn - rn) / selisih + 2;
    } else {
      h = (rn - gn) / selisih + 4;
    }
    h *= 60;
  }

  return { h, s: s * 100, l: l * 100 };
}

export function hslKeRgb(h, s, l) {
  const hn = ((h % 360) + 360) % 360;
  const sn = jepit(s, 0, 100) / 100;
  const ln = jepit(l, 0, 100) / 100;
  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
  const m = ln - c / 2;

  let r = 0;
  let g = 0;
  let b = 0;

  if (hn < 60) {
    r = c;
    g = x;
  } else if (hn < 120) {
    r = x;
    g = c;
  } else if (hn < 180) {
    g = c;
    b = x;
  } else if (hn < 240) {
    g = x;
    b = c;
  } else if (hn < 300) {
    r = x;
    b = c;
  } else {
    r = c;
    b = x;
  }

  return {
    r: Math.round((r + m) * 255),
    g: Math.round((g + m) * 255),
    b: Math.round((b + m) * 255),
  };
}

export function hexKeHsv(hex) {
  const { r, g, b } = hexKeRgb(hex);
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const maks = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const selisih = maks - min;

  let h = 0;
  if (selisih !== 0) {
    if (maks === rn) {
      h = 60 * (((gn - bn) / selisih) % 6);
    } else if (maks === gn) {
      h = 60 * ((bn - rn) / selisih + 2);
    } else {
      h = 60 * ((rn - gn) / selisih + 4);
    }
  }
  if (h < 0) h += 360;

  const s = maks === 0 ? 0 : (selisih / maks) * 100;
  const v = maks * 100;

  return { h, s, v };
}

export function hsvKeHex(h, s, v) {
  const hn = ((h % 360) + 360) % 360;
  const sn = jepit(s, 0, 100) / 100;
  const vn = jepit(v, 0, 100) / 100;
  const c = vn * sn;
  const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
  const m = vn - c;

  let r = 0;
  let g = 0;
  let b = 0;

  if (hn < 60) {
    r = c;
    g = x;
  } else if (hn < 120) {
    r = x;
    g = c;
  } else if (hn < 180) {
    g = c;
    b = x;
  } else if (hn < 240) {
    g = x;
    b = c;
  } else if (hn < 300) {
    r = x;
    b = c;
  } else {
    r = c;
    b = x;
  }

  return rgbKeHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
}

export function luminansiRelatif(hex) {
  const { r, g, b } = hexKeRgb(hex);
  const kanal = [r, g, b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * kanal[0] + 0.7152 * kanal[1] + 0.0722 * kanal[2];
}

export function rasioKontras(hexA, hexB) {
  const lA = luminansiRelatif(hexA);
  const lB = luminansiRelatif(hexB);
  const terang = Math.max(lA, lB);
  const gelap = Math.min(lA, lB);
  return (terang + 0.05) / (gelap + 0.05);
}

export function hitungWarnaTeksKontras(hexLatar) {
  const putih = '#FFFFFF';
  const gelap = '#0F172A';
  return rasioKontras(hexLatar, putih) >= rasioKontras(hexLatar, gelap) ? putih : gelap;
}

export function hitungWarnaTemaGelap(hexDasar) {
  const normal = normalisasiHex(hexDasar) || WARNA_UTAMA_BAWAAN;
  const { r, g, b } = hexKeRgb(normal);
  const { h, s, l } = rgbKeHsl(r, g, b);
  // Angkat kecerahan warna gelap agar tetap terbaca jelas di atas permukaan mode gelap
  const lBaru = l < 58 ? jepit(l + (64 - l) * 0.62, 54, 72) : jepit(l, 56, 76);
  const sBaru = s > 15 ? jepit(s * 0.94, 42, 92) : s;
  const rgb = hslKeRgb(h, sBaru, lBaru);
  return rgbKeHex(rgb.r, rgb.g, rgb.b);
}

export function hitungTokenWarnaUtama(hexDasar, modeGelap = false) {
  const dasar = normalisasiHex(hexDasar) || WARNA_UTAMA_BAWAAN;
  const primary = modeGelap ? hitungWarnaTemaGelap(dasar) : dasar;
  const onPrimary = hitungWarnaTeksKontras(primary);
  const { r, g, b } = hexKeRgb(primary);
  const { h, s, l } = rgbKeHsl(r, g, b);

  const hoverRgb = hslKeRgb(h, s, modeGelap ? jepit(l + 6, 0, 92) : jepit(l - 7, 10, 90));
  const primaryHover = rgbKeHex(hoverRgb.r, hoverRgb.g, hoverRgb.b);

  return {
    '--primary': primary,
    '--on-primary': onPrimary,
    '--primary-hover': primaryHover,
    '--primary-soft': `rgba(${r}, ${g}, ${b}, ${modeGelap ? 0.2 : 0.12})`,
    '--primary-soft-kuat': `rgba(${r}, ${g}, ${b}, ${modeGelap ? 0.32 : 0.2})`,
    '--primary-ring': `rgba(${r}, ${g}, ${b}, ${modeGelap ? 0.42 : 0.28})`,
    '--primary-tepi': `rgba(${r}, ${g}, ${b}, ${modeGelap ? 0.5 : 0.34})`,
  };
}

export function deteksiModeGelapSistem() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function terapkanTemaAplikasi({ tema = 'terang', warnaUtama = WARNA_UTAMA_BAWAAN, ukuranTeks = 'sedang' }) {
  if (typeof document === 'undefined') return false;
  const modeGelap = tema === 'gelap' || (tema === 'otomatis' && deteksiModeGelapSistem());
  const akar = document.documentElement;
  akar.setAttribute('data-tema', modeGelap ? 'gelap' : 'terang');
  akar.setAttribute('data-ukuran', ukuranTeks || 'sedang');

  const token = hitungTokenWarnaUtama(warnaUtama, modeGelap);
  for (const [kunci, nilai] of Object.entries(token)) {
    akar.style.setProperty(kunci, nilai);
  }

  const metaTema = document.querySelector('meta[name="theme-color"]');
  if (metaTema) {
    metaTema.setAttribute('content', modeGelap ? '#0B1220' : '#F4F6FB');
  }
  return modeGelap;
}
