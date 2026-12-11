import { ArrowDownTrayIcon, DevicePhoneMobileIcon } from '@heroicons/react/24/outline';
import { Lembar, PemilihWarna, Pill, TabSegmen } from '@bersama/ui';

export default function HalamanPengaturan({
  terbuka,
  padaTutup,
  pengaturan,
  padaUbahPengaturan,
  eventPasang,
  sudahTerpasang,
  adalahSafariIos,
  padaPasangPwa,
}) {
  return (
    <Lembar terbuka={terbuka} padaTutup={padaTutup} judul="Pengaturan" lebar>
      <div className="tumpuk-besar">
        <section className="bagian-pengaturan">
          <h3 className="bagian-properti__judul">Tampilan</h3>

          <div className="tumpuk-kecil">
            <span className="ui-label">Tema</span>
            <TabSegmen
              nilai={pengaturan.tema}
              padaUbah={(tema) => padaUbahPengaturan({ tema })}
              lebarPenuh
              labelAria="Pilih tema aplikasi"
              pilihan={[
                { nilai: 'terang', label: 'Terang' },
                { nilai: 'gelap', label: 'Gelap' },
                { nilai: 'otomatis', label: 'Otomatis' },
              ]}
            />
          </div>

          <div className="tumpuk-kecil">
            <span className="ui-label">Ukuran Teks</span>
            <TabSegmen
              nilai={pengaturan.ukuranTeks}
              padaUbah={(ukuranTeks) => padaUbahPengaturan({ ukuranTeks })}
              lebarPenuh
              labelAria="Pilih ukuran teks"
              pilihan={[
                { nilai: 'kecil', label: 'Kecil' },
                { nilai: 'sedang', label: 'Sedang' },
                { nilai: 'besar', label: 'Besar' },
              ]}
            />
          </div>

          <PemilihWarna
            label="Warna Utama"
            nilai={pengaturan.warnaUtama}
            padaUbah={(warnaUtama) => padaUbahPengaturan({ warnaUtama })}
          />
        </section>

        <section className="bagian-pengaturan">
          <div className="baris-pisah">
            <h3 className="bagian-properti__judul">Pasang Aplikasi</h3>
            {sudahTerpasang ? <Pill varian="sukses">Terpasang</Pill> : <Pill>PWA Offline</Pill>}
          </div>

          {sudahTerpasang ? (
            <p className="teks-petunjuk">
              Buatin sudah berjalan sebagai aplikasi terpasang di perangkat ini.
            </p>
          ) : eventPasang ? (
            <div className="tumpuk-kecil">
              <p className="teks-petunjuk">
                Pasang Buatin ke perangkat agar terbuka penuh dan bisa dipakai tanpa koneksi
                internet.
              </p>
              <div>
                <button
                  type="button"
                  className="ui-tombol ui-tombol--utama"
                  onClick={padaPasangPwa}
                >
                  <ArrowDownTrayIcon width={20} height={20} aria-hidden="true" />
                  <span>Pasang Buatin</span>
                </button>
              </div>
            </div>
          ) : adalahSafariIos ? (
            <div className="kotak-petunjuk-pwa">
              <DevicePhoneMobileIcon width={22} height={22} aria-hidden="true" />
              <p className="teks-petunjuk" style={{ margin: 0 }}>
                Di Safari iPhone atau iPad: tekan tombol Bagikan di bilah bawah, lalu pilih Tambah
                ke Layar Utama.
              </p>
            </div>
          ) : (
            <div className="kotak-petunjuk-pwa">
              <DevicePhoneMobileIcon width={22} height={22} aria-hidden="true" />
              <p className="teks-petunjuk" style={{ margin: 0 }}>
                Buka menu browser lalu pilih Pasang Aplikasi atau Tambah ke Layar Utama untuk
                akses offline.
              </p>
            </div>
          )}
        </section>
      </div>
    </Lembar>
  );
}
